"use client";
import { useEffect, useState } from "react";
type Task = { id: string; title: string; category: string; due: string; done: boolean };
const KEY = "desva:tarefas";
const cats = ["Documentos","Governo","Saúde","Educação","Transporte","Trabalho","Moradia","Finanças","Tecnologia","Consumidor","Serviços cotidianos"];
const valid = (x: unknown): x is Task[] => Array.isArray(x) && x.every(t => t && typeof t.id === "string" && typeof t.title === "string" && typeof t.category === "string" && typeof t.due === "string" && typeof t.done === "boolean");
export default function Tarefas() {
  const [tasks, setTasks] = useState<Task[]>([]), [msg, setMsg] = useState("");
  useEffect(() => {
    try { const x = JSON.parse(localStorage.getItem(KEY) ?? "[]"); if (valid(x)) setTasks(x); }
    catch { setMsg("Não foi possível ler as tarefas salvas."); }
  }, []);
  function save(next: Task[]) {
    setTasks(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); setMsg(""); }
    catch { setMsg("O navegador não permitiu salvar. Baixe um backup."); }
  }
  function backup() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(tasks)], { type: "application/json" }));
    a.download = "desva-backup.json"; a.click();
  }
  async function restore(input: HTMLInputElement) {
    try {
      const x = JSON.parse(await input.files![0].text());
      if (!valid(x)) throw 0;
      save([...tasks, ...x.filter(n => !tasks.some(t => t.id === n.id))]);
    } catch { setMsg("Esse arquivo não é um backup do Desva."); }
    input.value = "";
  }
  const sorted = [...tasks].sort((a, b) => Number(a.done) - Number(b.done) || (a.due || "9").localeCompare(b.due || "9"));
  return (<>
    <h2>Minhas tarefas</h2>
    <form onSubmit={e => {
      e.preventDefault(); const form = e.currentTarget, f = new FormData(form);
      const title = String(f.get("title")).trim(); if (!title) return;
      save([...tasks, { id: crypto.randomUUID(), title, category: String(f.get("category")), due: String(f.get("due")), done: false }]);
      form.reset();
    }}>
      <input name="title" required maxLength={200} placeholder="O que precisa resolver?" />
      <select name="category" aria-label="Categoria">{cats.map(c => <option key={c}>{c}</option>)}</select>
      <input name="due" type="date" aria-label="Prazo" />
      <button className="main">Adicionar</button>
    </form>
    <p role="status">{msg || (tasks.length ? "" : "Nenhuma tarefa ainda. Adicione a primeira.")}</p>
    <ul>{sorted.map(t => (
      <li key={t.id} className={t.done ? "done" : ""}>
        <input type="checkbox" aria-label={"Concluir " + t.title} checked={t.done} onChange={() => save(tasks.map(x => x.id === t.id ? { ...x, done: !x.done } : x))} />
        <span>{t.title}<br /><small>{t.category}{t.due && ", até " + t.due.split("-").reverse().join("/")}</small></span>
        <button onClick={() => save(tasks.filter(x => x.id !== t.id))}>Excluir</button>
      </li>))}</ul>
    <p><button onClick={backup}>Baixar backup</button></p>
    <label>Restaurar backup: <input type="file" accept="application/json" onChange={e => restore(e.currentTarget)} /></label>
  </>);
}
