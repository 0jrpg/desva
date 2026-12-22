export type Task = { id: string; title: string; category: string; due: string; done: boolean };
export type Data = { name: string; apiKey: string; tasks: Task[]; chat: { role: "user" | "model"; text: string }[]; terms?: string };
export type Session = { id: string; auth: string; key: CryptoKey; version: number };
const enc = (s: string) => new TextEncoder().encode(s);
const hex = (b: ArrayBuffer) => Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, "0")).join("");
async function call(body: object) {
  const url = process.env.NEXT_PUBLIC_API_URL;
  if (!url) throw new Error("O endereço do servidor de login não foi configurado (API_URL).");
  const r = await fetch(url.replace(/\/$/, "") + "/api/vault", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (r.status === 404 && (body as { action: string }).action === "read") return null;
  if (r.status === 403) throw new Error("Usuário já existe com outra senha, ou a senha está errada.");
  if (r.status === 409) throw new Error("Os dados mudaram em outro aparelho. Saia e entre de novo.");
  if (!r.ok) throw new Error("O servidor não respondeu direito (erro " + r.status + ").");
  return r.json();
}
export async function save(s: Session, data: Data) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const out = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, s.key, enc(JSON.stringify(data))));
  let bin = ""; [...iv, ...out].forEach(c => bin += String.fromCharCode(c));
  s.version = (await call({ action: "write", id: s.id, auth: s.auth, version: s.version, data: btoa(bin) })).version;
}
export async function remove(s: Session) { await call({ action: "delete", id: s.id, auth: s.auth }); }
export async function login(user: string, password: string) {
  const id = hex(await crypto.subtle.digest("SHA-256", enc("desva:" + user.trim().toLowerCase()))).slice(0, 32);
  const raw = await crypto.subtle.importKey("raw", enc(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc("desva:" + id), iterations: 600000, hash: "SHA-256" }, raw, 512);
  const key = await crypto.subtle.importKey("raw", bits.slice(0, 32), "AES-GCM", false, ["encrypt", "decrypt"]);
  const session: Session = { id, auth: hex(bits.slice(32)), key, version: 0 };
  const found = await call({ action: "read", id, auth: session.auth });
  if (!found) {
    const data: Data = { name: user.trim(), apiKey: "", tasks: [], chat: [] };
    await save(session, data);
    return { session, data, created: true };
  }
  const bytes = Uint8Array.from(atob(found.data), c => c.charCodeAt(0));
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes.slice(0, 12) }, key, bytes.slice(12));
  session.version = found.version;
  return { session, data: JSON.parse(new TextDecoder().decode(plain)) as Data, created: false };
}
