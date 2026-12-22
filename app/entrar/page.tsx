"use client";
import { base } from "@/lib/base";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function Entrar() {
  const [email, setEmail] = useState(""), [password, setPassword] = useState(""), [msg, setMsg] = useState("");
  async function run(mode: "in" | "up" | "reset") {
    setMsg("Aguarde…");
    const origin = location.origin;
    const { error } =
      mode === "in" ? await supabase.auth.signInWithPassword({ email, password }) :
      mode === "up" ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: origin + base + "/tarefas/" } }) :
      await supabase.auth.resetPasswordForEmail(email, { redirectTo: origin + base + "/nova-senha/" });
    if (error) return setMsg("Não deu certo: " + error.message);
    if (mode === "in") location.href = base + "/tarefas/";
    else setMsg("Confira seu e-mail para continuar.");
  }
  return (<>
    <h2>Entrar no Desva</h2>
    <form className="col" onSubmit={e => { e.preventDefault(); run("in"); }}>
      <input type="email" required placeholder="E-mail" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" required minLength={8} placeholder="Senha (8+ caracteres)" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="main">Entrar</button>
      <button type="button" onClick={e => e.currentTarget.form!.reportValidity() && run("up")}>Criar conta</button>
      <button type="button" onClick={() => email ? run("reset") : setMsg("Digite seu e-mail primeiro.")}>Esqueci a senha</button>
    </form>
    <p role="status">{msg}</p>
  </>);
}
