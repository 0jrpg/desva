"use client";
import { useRef, useState } from "react";
import { base, versao } from "@/lib/base";
import { Data, Session, login, save, remove } from "@/lib/vault";
import "./dash.css";
const nav = [["inicio","⌂","Início"],["ia","✦","Desva IA"],["servicos","▦","Serviços"],["tarefas","☑","Minhas tarefas"],["lembretes","◷","Lembretes"],["config","⚙","Configurações"]];
const services = [
  ["📄","Documentos","CPF e Receita Federal","https://www.gov.br/receitafederal/pt-br"],
  ["🏛️","Governo","Portal gov.br","https://www.gov.br/pt-br"],
  ["💚","Saúde","Meu SUS Digital","https://meususdigital.saude.gov.br"],
  ["🎓","Educação","Enem e Inep","https://www.gov.br/inep/pt-br"],
  ["🚌","Transporte","CNH, veículos e multas","https://portalservicos.senatran.serpro.gov.br"],
  ["💼","Trabalho","Meu INSS","https://meu.inss.gov.br"],
  ["💳","Finanças","Registrato do Banco Central","https://registrato.bcb.gov.br"],
  ["🛒","Consumidor","Reclamações","https://www.consumidor.gov.br"],
  ["🗳️","Eleitor","Justiça Eleitoral","https://www.tse.jus.br"],
];
const br = (d: string) => d.split("-").reverse().join("/");
export default function Painel() {
  const [data, setData] = useState<Data | null>(null), [view, setView] = useState("inicio");
  const [msg, setMsg] = useState(""), [busy, setBusy] = useState(false);
  const [q, setQ] = useState(""), [ask, setAsk] = useState("");
  const vault = useRef<Session | null>(null), cur = useRef<Data | null>(null), queue = useRef(Promise.resolve());
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  function flush() {
    clearTimeout(timer.current);
    queue.current = queue.current.then(async () => {
      const next = cur.current!; await save(vault.current!, next);
      if (cur.current === next) window.onbeforeunload = null;
    }).catch(e => setMsg("Não salvou: " + e.message));
    return queue.current;
  }
  function update(fn: (d: Data) => Data) {
    const next = fn(cur.current!); cur.current = next; setData(next);
    window.onbeforeunload = e => e.preventDefault();
    clearTimeout(timer.current); timer.current = setTimeout(flush, 1500);
  }
  const [sure, setSure] = useState(false);
  async function erase() {
    if (!sure) return setSure(true);
    clearTimeout(timer.current); await queue.current;
    try { await remove(vault.current!); window.onbeforeunload = null; location.reload(); }
    catch (e) { setMsg(e instanceof Error ? e.message : "Não foi possível excluir."); }
  }
  function download() {
    const { apiKey: _, ...rest } = cur.current!;
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(rest, null, 2)], { type: "application/json" })); a.download = "meus-dados-desva.json"; a.click();
  }
  async function leave() { await flush(); location.reload(); }
  async function enter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    setBusy(true); setMsg("");
    try {
      const r = await login(String(f.get("user")), String(f.get("pass")));
      vault.current = r.session; cur.current = r.data; setData(r.data);
      setMsg(r.created ? "Conta nova criada." : "");
      if (!r.data.terms?.startsWith(versao)) update(d => ({ ...d, terms: versao + " " + new Date().toISOString() }));
    } catch (err) { setMsg(err instanceof Error ? err.message : "Não foi possível entrar."); }
    setBusy(false);
  }
  async function send(text: string) {
    if (!text.trim() || busy) return;
    setView("ia");
    if (!cur.current!.apiKey) { setAsk(text); return setMsg("Cole sua chave gratuita em Configurações para usar a IA."); }
    setBusy(true); setMsg(""); setAsk("");
    const chat = [...cur.current!.chat.slice(-48), { role: "user" as const, text }];
    try {
      const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent", {
        method: "POST", signal: AbortSignal.timeout(40000),
        headers: { "Content-Type": "application/json", "x-goog-api-key": cur.current!.apiKey },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: "Você é a Desva IA. Responda em português brasileiro, claro e objetivo, sobre burocracias e tarefas do dia a dia no Brasil. Dê passos em checklist. Não invente leis, valores, prazos ou links; diga quando não souber e indique o órgão oficial para confirmar." }] },
          contents: chat.slice(-9).map(m => ({ role: m.role, parts: [{ text: m.text }] })),
        }),
      });
      if (!r.ok) throw new Error(r.status === 429 ? "Limite gratuito atingido. Tente mais tarde." : "A IA recusou o pedido (erro " + r.status + "). Confira sua chave.");
      const answer = (await r.json()).candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("");
      if (!answer) throw new Error("A IA não devolveu resposta. Reformule a pergunta.");
      update(d => ({ ...d, chat: [...chat, { role: "model", text: answer }] }));
    } catch (e) { setAsk(text); setMsg(e instanceof Error ? e.message : "Falha de conexão."); }
    setBusy(false);
  }
  if (!data) return (
    <div className="dash login">
      <form onSubmit={enter} className="box">
        <div className="mark">D</div>
        <h2>Entrar ou criar conta</h2>
        <input name="user" required minLength={3} maxLength={40} autoComplete="username" placeholder="Usuário" />
        <input name="pass" type="password" required minLength={10} autoComplete="current-password" placeholder="Senha (10+ caracteres)" />
        <label><input type="checkbox" required /><span>Li e aceito os <a href={base + "/termos/"} target="_blank">Termos de Uso</a> e a <a href={base + "/privacidade/"} target="_blank">Política de Privacidade</a>.</span></label>
        <button className="go" disabled={busy}>{busy ? "Aguarde…" : "Entrar"}</button>
        <small>Se o usuário ainda não existir, a conta é criada agora. Guarde a senha: não há recuperação.</small>
        <a href={base + "/"}>Voltar ao site</a><p role="status">{msg}</p>
      </form>
    </div>
  );
  const open_ = data.tasks.filter(t => !t.done), dated = open_.filter(t => t.due).sort((a, b) => a.due.localeCompare(b.due));
  const toggle = (id: string) => update(d => ({ ...d, tasks: d.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t) }));
  const list = (items: Data["tasks"]) => items.length ? <ul>{items.map(t => <li key={t.id} className={t.done ? "done" : ""}>
    <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} aria-label={"Concluir " + t.title} />
    <span>{t.title}<small>{t.category}</small></span>{t.due && <em>{br(t.due)}</em>}
    <button aria-label={"Excluir " + t.title} onClick={() => update(d => ({ ...d, tasks: d.tasks.filter(x => x.id !== t.id) }))}>✕</button></li>)}</ul> : <p>Nada por aqui ainda.</p>;
  const cards = (items: string[][]) => <div className="cats">{items.map(([i, c, d, u]) => <a key={c} href={u} target="_blank" rel="noreferrer"><b>{i}</b><strong>{c}</strong><small>{d}</small></a>)}</div>;
  const found = q.trim().toLowerCase();
  return (
    <div className="dash">
      <aside>
        <div className="brand"><div className="mark">D</div><div><strong>DESVA</strong><small>Descomplica Vida Adulta</small></div></div>
        {nav.map(([id, icon, label]) => <button key={id} aria-current={view === id} onClick={() => { setView(id); setQ(""); setMsg(""); }}><i>{icon}</i><span>{label}</span></button>)}
        <button className="out" onClick={leave}><i>⇥</i><span>Sair</span></button>
      </aside>
      <div className="content">
        <input className="search" type="search" aria-label="Pesquisar" placeholder="Pesquise serviços e tarefas…" value={q} onChange={e => setQ(e.target.value)} />
        <p role="status">{msg}</p>
        <div className="view" key={found ? "busca" : view}>
          {found ? <><h3>Resultados</h3>{cards(services.filter(s => s.join(" ").toLowerCase().includes(found)))}{list(data.tasks.filter(t => (t.title + t.category).toLowerCase().includes(found)))}</>
          : view === "inicio" ? <>
            <section className="banner">
              <h1>A vida já é complicada.<br /><em>Resolver as coisas não precisa ser.</em></h1>
              <p>Olá, {data.name}. Você tem {open_.length} tarefa(s) em aberto.</p>
              <form onSubmit={e => { e.preventDefault(); send(ask); }}><input value={ask} onChange={e => setAsk(e.target.value)} placeholder="Pergunte ao Desva…" aria-label="Pergunte ao Desva" /><button className="go" aria-label="Enviar">➜</button></form>
              <div className="orb" aria-hidden>✦</div>
            </section>
            <div className="grid">
              <article><h3>Minhas tarefas</h3>{list(open_.slice(0, 3))}<button className="go" onClick={() => setView("tarefas")}>+ Adicionar tarefa</button></article>
              <article><h3>Próximos lembretes</h3>{list(dated.slice(0, 3))}</article>
              <article className="tip"><h3>🚀 Organização é o segredo</h3><p>Dê um prazo a cada pendência e acompanhe por aqui.</p><button onClick={() => setView("ia")}>Conversar com a IA</button></article>
            </div>
            <h3>Explore por categoria</h3>{cards(services.slice(0, 6))}
          </> : view === "ia" ? <article>
            <h3>Desva IA</h3>
            <small>No plano gratuito do Google, as conversas podem ser usadas para melhorar os produtos dele. Não envie dados pessoais e confirme respostas em fontes oficiais.</small>
            {data.chat.map((m, i) => <div key={i} className={"msg " + m.role}>{m.text}</div>)}
            {busy && <div className="msg model typing">Pensando…</div>}
            <form onSubmit={e => { e.preventDefault(); send(ask); }}><input value={ask} onChange={e => setAsk(e.target.value)} placeholder="Qual é a sua dúvida?" aria-label="Sua dúvida" /><button className="go" disabled={busy}>Enviar</button></form>
            {data.chat.length > 0 && <button onClick={() => update(d => ({ ...d, chat: [] }))}>Apagar conversa</button>}
          </article> : view === "servicos" ? <><h3>Portais oficiais</h3>{cards(services)}</>
          : view === "tarefas" ? <article><h3>Minhas tarefas</h3>
            <form onSubmit={e => { e.preventDefault(); const form = e.currentTarget, f = new FormData(form); const title = String(f.get("title")).trim(); if (!title) return;
              update(d => ({ ...d, tasks: [...d.tasks, { id: crypto.randomUUID(), title, category: String(f.get("cat")), due: String(f.get("due")), done: false }] })); form.reset(); }}>
              <input name="title" required maxLength={200} placeholder="O que precisa resolver?" />
              <select name="cat" aria-label="Categoria">{services.map(s => <option key={s[1]}>{s[1]}</option>)}</select>
              <input name="due" type="date" aria-label="Prazo" /><button className="go">Adicionar</button>
            </form>{list(data.tasks)}</article>
          : view === "lembretes" ? <article><h3>Prazos em aberto</h3>{list(dated)}</article>
          : <article><h3>Inteligência artificial</h3>
            <p>Crie uma chave gratuita no <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">Google AI Studio</a> e cole aqui. Ela é salva criptografada.</p>
            <form onSubmit={e => { e.preventDefault(); const k = String(new FormData(e.currentTarget).get("k")).trim(); update(d => ({ ...d, apiKey: k })); setMsg("Chave salva."); }}>
              <input name="k" type="password" defaultValue={data.apiKey} placeholder="Chave da API" aria-label="Chave da API" autoComplete="off" /><button className="go">Salvar chave</button></form>
            <h3>Seus dados</h3>
            <button onClick={download}>Baixar meus dados</button> <button onClick={erase}>{sure ? "Confirmar exclusão definitiva" : "Excluir minha conta"}</button>
            <p><a href={base + "/termos/"} target="_blank">Termos de Uso</a> <a href={base + "/privacidade/"} target="_blank">Política de Privacidade</a></p>
          </article>}
        </div>
      </div>
    </div>
  );
}
