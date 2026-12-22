"use client";
import { useState } from "react";
const ex = {
  "Renovar a CNH": ["Conferir a validade da CNH", "Consultar o site do Detran do seu estado", "Separar os documentos pedidos", "Agendar o exame médico"],
  "Conta de internet alta": ["Comparar com a fatura anterior", "Marcar cobranças desconhecidas", "Anotar o protocolo do atendimento", "Pedir a revisão à operadora"],
  "Mudar de casa": ["Ler o contrato atual", "Avisar o proprietário", "Transferir água, luz e internet", "Atualizar seu endereço"],
};
type K = keyof typeof ex;
export default function Demo() {
  const [k, setK] = useState<K>("Renovar a CNH"), [ok, setOk] = useState<string[]>([]);
  const n = ex[k].filter(s => ok.includes(s)).length;
  return (
    <div className="panel">
      <div className="tabs">{(Object.keys(ex) as K[]).map(x => <button key={x} aria-pressed={x === k} onClick={() => setK(x)}>{x}</button>)}</div>
      <progress max={ex[k].length} value={n} aria-label="Progresso" />
      {ex[k].map(s => <label key={s} className={ok.includes(s) ? "on" : ""}>
        <input type="checkbox" checked={ok.includes(s)} onChange={() => setOk(o => o.includes(s) ? o.filter(y => y !== s) : [...o, s])} />{s}
      </label>)}
      <small>Exemplo ilustrativo. Confirme os passos no órgão ou empresa responsável.</small>
    </div>
  );
}
