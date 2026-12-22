import { versao } from "@/lib/base";
export default function Doc({ title, parts }: { title: string; parts: string[][] }) {
  return (<article className="doc"><h2>{title}</h2><p>Versão de {versao}.</p>
    {parts.map(([h, ...ps]) => <section key={h}><h3>{h}</h3>{ps.map(p => <p key={p}>{p}</p>)}</section>)}</article>);
}
