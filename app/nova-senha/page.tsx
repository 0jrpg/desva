"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function NovaSenha() {
  const [password, setPassword] = useState(""), [msg, setMsg] = useState("");
  return (<>
    <h2>Criar nova senha</h2>
    <form className="col" onSubmit={async e => {
      e.preventDefault();
      const { error } = await supabase.auth.updateUser({ password });
      setMsg(error ? "Não deu certo: " + error.message : "Senha alterada.");
    }}>
      <input type="password" required minLength={8} placeholder="Nova senha" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="main">Salvar senha</button>
    </form>
    <p role="status">{msg}</p>
  </>);
}
