# Grow Up Escola

Site institucional da Grow Up — Bilingual School, em Santo André. O objetivo do site é apresentar a escola e gerar solicitações de visita por formulário e WhatsApp.

## Requisitos

- Node.js 20 ou superior
- npm
- Conta no Supabase do projeto da Grow Up
- Conta na Vercel para implantação

## Instalação

```sh
git clone https://github.com/mktdagrowup/sitedagrowup.git
cd sitedagrowup
cp .env.example .env.local
npm ci
```

Preencha `.env.local` com as variáveis públicas do Supabase. Não versionar arquivos `.env`.

## Variáveis públicas

| Nome | Uso |
| --- | --- |
| `VITE_SUPABASE_URL` | URL do projeto Supabase |
| `VITE_SUPABASE_PROJECT_ID` | ID do projeto Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Chave pública (`anon` ou `sb_publishable_...`) |

Segredos — por exemplo `RESEND_API_KEY` — devem existir apenas no painel do Supabase. Nunca coloque chaves `service_role` no frontend, na Vercel ou em arquivos rastreados pelo Git.

## Comandos

```sh
npm run dev
npm run lint
npm run test
npm run build
npm run preview
```

O servidor de desenvolvimento sobe em `http://localhost:8080`.

## Arquitetura

- React, TypeScript e Vite
- Tailwind CSS e componentes shadcn/ui
- React Router para as páginas institucionais
- Supabase JS para invocar a Edge Function `send-lead-emails`
- A função envia e-mail de confirmação ao lead e notificação para `contato@growupescola.com.br` via Resend

Não há banco de dados obrigatório no frontend: o fluxo atual depende apenas da função de e-mail.

## Implantação na Vercel

1. Conecte o repositório `mktdagrowup/sitedagrowup`.
2. Framework: Vite. Instalação: `npm ci`. Build: `npm run build`. Saída: `dist`.
3. Configure as três variáveis `VITE_SUPABASE_*` em Development, Preview e Production.
4. O arquivo `vercel.json` faz o fallback de SPA para o React Router.

Não configure `RESEND_API_KEY` nem `service_role` na Vercel.

## Publicação da Edge Function

No projeto Supabase `ssziuizeciugrhdynauv`:

```sh
supabase link --project-ref ssziuizeciugrhdynauv
supabase secrets set --env-file ./path-local-nao-versionado.env
supabase functions deploy send-lead-emails --project-ref ssziuizeciugrhdynauv
```

A função permanece com `verify_jwt = false` porque o formulário é público. Confirme que os remetentes `naoresponda@growupescola.com.br` e `site@growupescola.com.br` estão autorizados no Resend.

## Segurança

- Não versionar `.env`, `.env.local`, `.vercel` ou arquivos temporários do Supabase.
- Não commitar tokens, chaves ou digest de segredos.
- Use apenas a chave pública no cliente.
