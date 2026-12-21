# Portfólio — João Gabriel

Portfólio profissional de João Gabriel Pereira da Silva Neto, Desenvolvedor Full Stack Sênior.
Feito com **Vue 3 + Vite + TypeScript**, bilíngue (português e inglês) e publicado na **Cloudflare**.

## Recursos

- Seções: início, sobre, experiência, projetos, habilidades e contato
- Português por padrão, com opção de inglês (lembra a escolha)
- Tema escuro por padrão, com opção de tema claro
- Currículo em PDF para download no idioma selecionado
- Layout responsivo e animações que respeitam "reduzir movimento"

## Desenvolvimento

Requer Node.js 22.12 ou superior.

```bash
npm install
npm run dev       # servidor local em http://localhost:5173
npm run build     # checa tipos e gera dist/
npm run preview   # serve a build localmente
```

## Como editar o conteúdo

- Textos em português: `src/content/pt.ts`
- Textos em inglês: `src/content/en.ts`
- Nome, e-mail e links: `src/content/profile.ts`
- Currículos: `public/cv/`

## Deploy na Cloudflare

O workflow `.github/workflows/deploy.yml` roda a build em todo push e pull request.
Quando a build roda na `main`, o site é publicado na Cloudflare (Workers com assets estáticos,
configurado em `wrangler.jsonc`).

Configuração única, em **Settings → Secrets and variables → Actions** do repositório:

| Secret | Onde conseguir |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare → My Profile → API Tokens → Create Token → modelo **Edit Cloudflare Workers** |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare → Workers & Pages → Account ID (coluna da direita) |

Depois do primeiro deploy, o site fica em `https://joao-gabriel-portfolio.<seu-subdominio>.workers.dev`.
Para usar um domínio próprio, adicione-o em Workers & Pages → joao-gabriel-portfolio → Settings → Domains & Routes.
