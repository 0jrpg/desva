# Desva

Site no GitHub Pages. Contas em `vault/<usuário em hash>/` (chunks criptografados) num repositório privado.

1. Crie o repositório **privado** `desva-vault`, marcando "Add a README".
2. Crie um token fine-grained só para `desva-vault`, com **Contents: Read and write**.
3. Na Vercel, importe o repositório `desva`, defina **Root Directory = server** e as variáveis `GITHUB_TOKEN`, `VAULT_REPO=0jrpg/desva-vault` e `ALLOWED_ORIGIN=https://0jrpg.github.io`.
4. No repositório `desva`: Settings > Secrets and variables > Actions > Variables > `API_URL` com o endereço da Vercel.
5. Rode a ação "Publicar no GitHub Pages". Nunca coloque o token no código.
