# Catedra University Front-End

Web front-end for the Department of Computer Systems and Technologies at the Technical University of Gabrovo.

## Stack

- React 19 + TypeScript 6
- Vite 8 (React Compiler enabled)
- MUI (Material UI) 9
- React Router 8
- Axios
- React Hook Form

## Getting started

```bash
npm install
npm run dev
```

The app runs on `http://localhost:5173`. API requests to `/api` are proxied to the backend at `http://localhost:3000` (see `vite.config.ts`).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run Oxlint |

## Project structure

```text
src
├── app                 # app shell, router, route-level error/guard components
│   └── routes          # application pages (admin, detail, mainPages)
├── api                 # typed API modules and shared axios client
├── assets              # static assets
├── context             # user/session context
├── data                # static department content
├── features            # feature-scoped components
├── i18n                # language provider and split dictionaries (en/bg)
├── theme               # MUI theme provider
├── types               # shared types
└── utils               # shared utilities (CSV/PDF export, etc.)
```

Feature code lives under `src/features/<feature>/components`. Application-level routes live under `src/app/routes`. Imports go one direction: shared modules → features → app.

## Authentication notes

Authentication is token-based against the backend. The client stores the session in `localStorage` under the `cst.user.*` keys. Admin routes under `/admin/*` are protected by `RequireAdmin`, and the client never fabricates a session for failed logins.

## Documentation

Additional engineering documentation is available in [`.agents/docs`](.agents/docs).
