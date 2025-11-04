# CardSense (Next.js + Spring Boot)

Front-end em **Next.js (App Router)** para consumir o seu back-end Spring Boot (Oracle FIAP).  
Tema **dark + verde** (igual ao antigo), login como primeira tela, rotas protegidas, ícone na aba e logo.

## Pré-requisitos
- Node.js 18+
- Back-end rodando em `http://localhost:8080` com as rotas:
  - `/alerts`, `/banks`, `/cards`, `/transactions`, `/users`

## Rodando o front
```bash
npm i
npm run dev
# http://localhost:3000
```

Se o back usar outra URL:
```bash
export NEXT_PUBLIC_API_BASE="http://localhost:8080"
npm run dev
```

## Login de teste
Use um usuário existente do seu back-end (ex.: `matheus@teste.com` / `1234`).  
O login grava os cookies `cs_token` e `cs_user` e redireciona para `/`.

## Rotas do app
- `/login` (pública) – autenticação por email/senha.
- `/` (Home) – “Olá, {nome}…”, cards e gráfico de categorias (montado via `/api/transacoes`).
- `/alertas` – CRUD via `/api/alertas` ↔ `/alerts` (Spring).
- `/bancos` – CRUD via `/api/bancos` ↔ `/banks`.
- `/cartoes` – CRUD via `/api/cartoes` ↔ `/cards`.
- `/perfil` – mostra `nome/email` do usuário logado, botão **Sair**.
- `/jornada` – gráfico de evolução (usa `/api/transacoes`) e “juros evitados”.
- `404` – página amigável.

## Proxy das APIs
Os handlers do Next em `/api/*` encaminham para o back:
- `/api/alertas` ↔ `/alerts` (+ `/[id]`)
- `/api/bancos` ↔ `/banks`
- `/api/cartoes` ↔ `/cards`
- `/api/usuarios` ↔ `/users`
- `/api/transacoes` ↔ `/transactions`

## Estilo
- **TailwindCSS** com as mesmas classes utilitárias do layout antigo: `bg-card`, `border-border`, `text-muted-foreground`, etc.
- Logo em `public/logo.svg` e favicon em `public/favicon.ico`.
