"use client";
import { base } from "@/lib/base";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
type Task = { id: string; title: string; category: string; due: string | null; done: boolean };
const cats = ["Documentos","Governo","Saúde","Educação","Transporte","Trabalho","Moradia","Finanças","Tecnologia","Consumidor","Serviços cotidianos"];
export default function Tarefas() {
  const [tasks, setTasks] = useState<Task[]>([]), [msg, setMsg] = useState("Carregando…");
  async function load() {
    const { data, error } = await supabase.from("tasks").select("*").order("done").order("due");
    if (error) return setMsg("Erro ao carregar: " + error.message);
    setTasks(data); setMsg(data.length ? "" : "Nenhuma tarefa ainda. Adicione a primeira.");
  }
  useEffect(() => { supabase.auth.getSession().then(({ data }) => data.session ? load() : location.replace(base + "/entrar/")); }, []);
  async function change(q: PromiseLike<{ error: { message: string } | null }>) {
    const { error } = await q;
    error ? setMsg("Não deu certo: " + error.message) : await load();
  }
  return (<>
    <h2>Minhas tarefas</h2>
    <form onSubmit={async e => {
      e.preventDefault(); const form = e.currentTarget; const f = new FormData(form);
      await change(supabase.from("tasks").insert({ title: f.get("title"), category: f.get("category"), due: f.get("due") || null }));
      form.reset();
    }}>
      <input name="title" required maxLength={200} placeholder="O que precisa resolver?" />
      <select name="category" aria-label="Categoria">{cats.map(c => <option key={c}>{c}</option>)}</select>
      <input name="due" type="date" aria-label="Prazo" />
      <button className="main">Adicionar</button>
    </form>
    <p role="status">{msg}</p>
    <ul>{tasks.map(t => (
      <li key={t.id} className={t.done ? "done" : ""}>
        <input type="checkbox" aria-label={"Concluir " + t.title} checked={t.done} onChange={() => change(supabase.from("tasks").update({ done: !t.done }).eq("id", t.id))} />
        <span>{t.title}<br /><small>{t.category}{t.due && ", até " + t.due.split("-").reverse().join("/")}</small></span>
        <button onClick={() => change(supabase.from("tasks").delete().eq("id", t.id))}>Excluir</button>
      </li>))}</ul>
    <button onClick={async () => { await supabase.auth.signOut(); location.href = base + "/"; }}>Sair</button>
  </>);
}
