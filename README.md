# Desva no GitHub Pages

1. Crie no Supabase um projeto e rode `supabase/schema.sql` e depois `supabase/audit.sql`.
2. No GitHub, crie o repositório `desva` e envie todos os arquivos (inclusive `.github`) para a branch `main`.
3. Em Settings > Pages, escolha **GitHub Actions** como fonte.
4. Em Settings > Secrets and variables > Actions > Variables, crie `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` (só a chave anon/publishable, nunca a service_role).
5. Em Actions, rode "Publicar no GitHub Pages".
6. No Supabase, em Authentication > URL Configuration, use `https://0jrpg.github.io/desva/` como Site URL e libere `https://0jrpg.github.io/desva/**`.

Local: copie `.env.example` para `.env.local` e rode `npm install && npm run dev`.
