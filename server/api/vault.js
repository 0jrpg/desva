import { createHash, timingSafeEqual } from "node:crypto";
const sha = s => createHash("sha256").update(s).digest("hex");
async function gh(path, method = "GET", body) {
  const r = await fetch(`https://api.github.com/repos/${process.env.VAULT_REPO}${path}`, { method, cache: "no-store",
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: "application/vnd.github+json", "User-Agent": "desva" },
    body: body && JSON.stringify(body) });
  if (r.status === 404 && method === "GET") return null;
  if (!r.ok) throw Object.assign(new Error("github " + r.status), { status: r.status });
  return r.json();
}
const file = async (path, ref) => { const f = await gh(`/contents/${path}?ref=${ref}`); return f && Buffer.from(f.content, "base64").toString(); };
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", process.env.ALLOWED_ORIGIN);
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  const { action, id, auth, data, version } = req.body ?? {};
  if (req.method !== "POST" || !/^[0-9a-f]{32}$/.test(id) || !/^[0-9a-f]{64}$/.test(auth) || !["read", "write", "delete"].includes(action)) return res.status(400).json({});
  if (action === "write" && (typeof data !== "string" || !data || data.length > 400000)) return res.status(413).json({});
  try {
    for (let i = 0; i < 4; i++) {
      const head = (await gh("/git/ref/heads/main")).object.sha, dir = `vault/${id}`;
      const raw = await file(`${dir}/index.json`, head), index = raw && JSON.parse(raw);
      if (index && !timingSafeEqual(Buffer.from(index.auth), Buffer.from(sha(auth)))) return res.status(403).json({});
      if (action === "read") {
        if (!index) return res.status(404).json({});
        const parts = await Promise.all(index.chunks.map(c => file(`${dir}/${c}`, head)));
        if (parts.some((p, n) => sha(p) !== index.chunks[n])) throw new Error("chunk corrompido");
        return res.status(200).json({ data: parts.join(""), version: index.version });
      }
      if (action === "delete" ? !index : (index?.version ?? 0) !== version) return res.status(409).json({});
      const parts = action === "delete" ? [] : data.match(/[\s\S]{1,16000}/g), chunks = parts.map(sha);
      const entry = (name, rest) => ({ path: `${dir}/${name}`, mode: "100644", type: "blob", ...rest });
      const tree = [
        ...parts.map((content, n) => entry(chunks[n], { content })),
        ...(index?.chunks ?? []).filter(c => !chunks.includes(c)).map(c => entry(c, { sha: null })),
        entry("index.json", action === "delete" ? { sha: null } : { content: JSON.stringify({ auth: sha(auth), version: version + 1, chunks }) }),
      ];
      const base = (await gh(`/git/commits/${head}`)).tree.sha;
      const t = await gh("/git/trees", "POST", { base_tree: base, tree });
      const c = await gh("/git/commits", "POST", { message: "vault", tree: t.sha, parents: [head] });
      try { await gh("/git/refs/heads/main", "PATCH", { sha: c.sha }); return res.status(200).json({ version: (version ?? 0) + 1 }); }
      catch (e) { if (e.status !== 422) throw e; }
    }
    res.status(503).json({});
  } catch (e) { console.error(e.message); res.status(502).json({}); }
}
