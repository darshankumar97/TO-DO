# Frontend Developer Task - Completed Implementation

This workspace contains a minimal end-to-end implementation of the assignment from the provided PDF.

Architecture:
- `backend/` - Node.js + Express API with JWT auth and SQLite (Prisma)
- `frontend/` - Next.js app with Tailwind CSS, auth, and a tasks dashboard

Quick start (requires Node.js + npm):

1. Backend

```
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
node prisma/seed.js
npm run dev
```

2. Frontend

```
cd frontend
npm install
npm run dev
```

Open http://localhost:3000

See `scaling_note.md` for notes on scaling to production.
