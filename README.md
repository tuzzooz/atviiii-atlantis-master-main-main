## Requisitos (pré-requisitos)
- Node.js (recomendado: 16+).

## Instalação
A partir da raiz do projeto, execute:

```powershell
**Atlantis — Web (Frontend + Backend)**

- Frontend: `prototype/react` (React + Vite + TypeScript)
- Backend: `server` (Node.js + Express + TypeScript + TypeORM + SQLite)

Recomenda-se executar backend e frontend em terminais separados

Requisitos
- Node.js 16+ (ou mais recente)

Instalação (uma vez)
1. Instale dependências do backend:

```powershell
cd server
npm install
```

2. Instale dependências do frontend:

```powershell
cd ..\prototype\react
npm install
```

Executando em desenvolvimento

Backend (API)

```powershell
cd server
npm run dev
```

Isso inicia o servidor na porta `3333` 
Frontend (UI)

```powershell
cd prototype\react
npm run dev
```

- `GET /clientes`, `POST /clientes`, `PUT /clientes/:id`, `DELETE /clientes/:id`
- `GET /acomodacoes`, `POST /acomodacoes`, `PUT /acomodacoes/:id`, `DELETE /acomodacoes/:id`
- `GET /hospedagens`, `POST /hospedagens`, `PUT /hospedagens/:id`,  `DELETE /hospedagens/:id`


