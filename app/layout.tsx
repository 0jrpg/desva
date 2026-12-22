import "./globals.css";
export const metadata = { title: "Desva: menos complicação, mais vida", description: "Organize o que você precisa resolver na vida adulta." };
export const viewport = { width: "device-width", initialScale: 1 };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&display=swap" /></head>
      <body>
        <header className="top">
          <a className="logo" href="/"><i aria-hidden />desva</a>
          <nav><a className="hide" href="/#como">Como funciona</a><a className="hide" href="/#areas">Áreas</a><a href="/tarefas">Minhas tarefas</a><a className="btn" href="/entrar">Entrar</a></nav>
        </header>
        <main>{children}</main>
        <footer><strong>desva</strong><span>Menos complicação. Mais vida.</span></footer>
      </body>
    </html>
  );
}
