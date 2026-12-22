import { base } from "@/lib/base";
import Demo from "./demo";
const areas = ["Documentos","Governo","Saúde","Educação","Transporte","Trabalho","Moradia","Finanças","Tecnologia","Consumidor","Serviços cotidianos"];
export default function Home() {
  return (<>
    <section className="hero">
      <div className="ribbon" aria-hidden />
      <div>
        <h1>Menos complicação. Mais vida.</h1>
        <p className="lead">Tire a burocracia da cabeça: anote o que precisa resolver, escolha um prazo e acompanhe até concluir.</p>
        <a className="btn main" href={base + "/tarefas/"}>Começar sem cadastro</a> <a className="btn" href="#como">Ver como funciona</a>
      </div>
      <Demo />
    </section>
    <section id="como">
      <h2>Do problema à tarefa concluída</h2>
      <ol className="steps">
        <li><b>Anote</b><p>Escreva o que está pendente com as suas palavras.</p></li>
        <li><b>Organize</b><p>Defina a área e o prazo para saber o que vem primeiro.</p></li>
        <li><b>Conclua</b><p>Marque o que terminou e mantenha a lista em dia.</p></li>
      </ol>
    </section>
    <section id="areas">
      <h2>Um lugar para cada parte da vida</h2>
      <ul className="areas">{areas.map(a => <li key={a}>{a}</li>)}</ul>
    </section>
    <section className="band">
      <div><h2>Suas tarefas são suas</h2><p>Elas ficam salvas neste navegador e não são enviadas a um servidor. Faça backup para não perdê-las.</p></div>
      <div><h2>Em construção</h2><p>Desva IA, guias com fontes oficiais, documentos e o app Android ainda não estão disponíveis.</p></div>
    </section>
    <section className="end"><h2>O que você quer resolver primeiro?</h2><a className="btn main" href={base + "/tarefas/"}>Começar agora</a></section>
  </>);
}
