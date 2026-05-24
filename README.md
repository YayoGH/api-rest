# TaskManager Web

TaskManager Web is a full-stack task management app with a React frontend, an Express REST API, and Supabase Postgres for relational storage. It is organized so the frontend talks only to the backend API; it never connects directly to Supabase.

## Project Structure

```txt
.
|- backend/
|- database/
|- frontend/
|- .gitignore
|- package.json
|- README.md
`- agents.md
```

- `frontend/`: React + Vite client with public and protected routes.
- `backend/`: Express + TypeScript API with JWT auth, validation, and Postgres access.
- `database/`: SQL scripts for schema creation and sample seed data.

## Tech Stack

- Frontend: React, TypeScript, Vite, React Router
- Backend: Node.js, Express, TypeScript, Zod, JWT, bcryptjs, pg
- Database: Supabase Postgres

## Environment Variables

Create local env files from the examples before starting development.

### Backend - `backend/.env`

```env
PORT=3000
CLIENT_URL=http://localhost:5173
DATABASE_URL=postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
BCRYPT_SALT_ROUNDS=10
```

### Frontend - `frontend/.env`

```env
VITE_API_URL=http://localhost:3000/api
```

- `DATABASE_URL` must point to your Supabase Postgres connection string.
- `CLIENT_URL` must match the local frontend origin for CORS.
- `VITE_API_URL` must point to the backend API, not to Supabase.

## Local Setup

1. Install workspace dependencies from the repository root:

```bash
npm install
```

2. Create local env files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

On Windows PowerShell you can use:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

3. Fill in `backend/.env` and `frontend/.env` with your local values.
4. Load the database schema into Supabase Postgres.
5. Optionally load seed data.
6. Start the backend.
7. Start the frontend in a separate terminal.

## Load `database/schema.sql` and `database/seed.sql` into Supabase

You have two straightforward options.

### Option 1 - Supabase SQL Editor

1. Open your Supabase project dashboard.
2. Go to `SQL Editor`.
3. Open `database/schema.sql`, copy its contents, and run it.
4. If you want demo data, open `database/seed.sql`, copy its contents, and run it after the schema finishes.

### Option 2 - `psql` against Supabase Postgres

Use the direct connection string from Supabase:

```bash
psql "postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres" -f database/schema.sql
psql "postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres" -f database/seed.sql
```

Run `schema.sql` first, then `seed.sql`.

## Startup Commands

Run these from the repository root.

### Backend

```bash
npm run dev:backend
```

### Frontend

```bash
npm run dev:frontend
```

Default local URLs:

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3000/api`

## Useful Workspace Scripts

- `npm run dev:backend` - starts the Express API in watch mode
- `npm run dev:frontend` - starts the Vite dev server
- `npm run check:backend` - runs backend TypeScript checks
- `npm run check:frontend` - runs frontend TypeScript checks

## Included Database Model

- `users`: stores account identity, unique email, and `password_hash`
- `categories`: stores per-user categories with unique names per user
- `tasks`: stores per-user tasks with optional category assignment
- `updated_at` triggers are included on all main tables
- task/category ownership is enforced so a task cannot reference another user's category

## Demo Seed Accounts

- Email: `valentina@taskmanager.dev` - Password: `Demo1234!`
- Email: `martin@taskmanager.dev` - Password: `Demo1234!`

## API Scope

Public endpoints:

- `POST /api/auth/register`
- `POST /api/auth/login`

Protected endpoints:

- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `GET /api/categories`
- `POST /api/categories`
- `PUT /api/categories/:id`
- `DELETE /api/categories/:id`

## Architecture Notes

- Authentication is handled by the backend with JWT; Supabase Auth is not used here.
- The frontend sends HTTP requests only to the backend API.
- The backend is the only layer that connects to Supabase Postgres.
- Authorization is enforced by filtering data per authenticated `user_id`.
