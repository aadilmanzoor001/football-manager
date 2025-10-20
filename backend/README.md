# Backend (NestJS + TypeORM + PostgreSQL)

## Prerequisites
- Node 20
- Docker (recommended for Postgres)

## Run with Docker Postgres
1. Start DB: `docker-compose up -d`
2. Install deps: `cd backend && npm install`
3. Start dev server: `npm run start:dev`
4. API runs on http://localhost:3000

Notes:
- TypeORM `synchronize: true` used for dev convenience.
- Team creation is simulated as an in-process delayed job.
