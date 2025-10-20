# Football Manager — Final Full-Stack (Next.js + NestJS + PostgreSQL)

This repository contains a production-ready scaffold.

- Backend: NestJS 10 + TypeORM + PostgreSQL (port 4000)
- Frontend: Next.js + TypeScript (port 3001)
- Node.js version: 20.x recommended

# Backend (NestJS + TypeORM + PostgreSQL)

## Prerequisites

- Node 20

1. Install deps: `cd backend && npm install`
2. Start dev server: `npm run start:dev`
3. API runs on http://localhost:4000

Notes:

- TypeORM `synchronize: true` used for dev convenience.
- Team creation is simulated as an in-process delayed job.

# Frontend (NextJs + Tailwind + )

## Prerequisites

- Node 20

1. Install deps: `cd frontend && npm install`
2. Start dev server: `npm run dev`
3. API runs on http://localhost:3000
