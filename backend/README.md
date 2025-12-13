# Backend (Express + Prisma)

This backend provides a simple auth, profile, and tasks CRUD API backed by SQLite via Prisma.

Run instructions:

1. Install dependencies

```
npm install
```

2. Generate Prisma client and run migrations

```
npx prisma generate
npx prisma migrate dev --name init
node prisma/seed.js
```

3. Start server

```
npm run dev
```

Default port: 4000.

API routes:
- POST /api/auth/register { name, email, password }
- POST /api/auth/login { email, password }
- GET /api/profile (secured)
- PUT /api/profile (secured) { name }
- POST /api/tasks (secured) { title, description }
- GET /api/tasks?completed=true&q=search (secured)
- GET /api/tasks/:id (secured)
- PUT /api/tasks/:id (secured)
- DELETE /api/tasks/:id (secured)

Note: Use Authorization: Bearer <token> for secured endpoints.
