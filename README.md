# Employee Management System

A full-stack HR administration application for managing employees and departments. It uses React/Vite on the client and Express/PostgreSQL on the server.

## Features

- HTTP-only cookie JWT administrator login/logout and route protection
- Dashboard statistics, recent employees, department bar chart and status doughnut chart
- Employee CRUD with server-side search, filters, date sorting and pagination
- Department CRUD with employee counts and deletion protection
- PostgreSQL constraints, parameterized queries, validation, rate-limited login, responsive UI and toast messages

## Stack

React, Vite, Tailwind CSS, Axios, Recharts, Node.js, Express, PostgreSQL (`pg`), JWT and bcrypt.

## Local development

1. Create a PostgreSQL database: `CREATE DATABASE employee_management;`
2. Copy `backend/.env.example` to `backend/.env` and set the PostgreSQL values, JWT secret, and administrator credentials.
3. Run the schema from the project root: `psql -U postgres -d employee_management -f backend/database/schema.sql`
4. Install and seed the backend:

   `cd backend`  
   `npm install`  
   `npm run seed`  
   `npm run dev`

5. In a second terminal, copy `frontend/.env.example` to `frontend/.env`, then run:

   `cd frontend`  
   `npm install`  
   `npm run dev`

Open `http://localhost:5173`. Log in with `ADMIN_EMAIL` and `ADMIN_PASSWORD` configured in the backend environment file. The seed is idempotent and creates five departments plus twenty employees.

## Render deployment

Deploy this repository as one Render **Web Service** and create a separate Render PostgreSQL database. The Express service builds and serves `frontend/dist`, so no separate static site is required.

1. Create a Render PostgreSQL database and copy its **Internal Database URL**.
2. Create a Web Service connected to this repository.
3. Set the following environment variables in the Web Service:

   ```text
   NODE_ENV=production
   DATABASE_URL=<Render PostgreSQL Internal Database URL>
   DB_SSL_MODE=disable
   JWT_SECRET=<long random secret>
   JWT_EXPIRES_IN=1d
   ADMIN_NAME=Administrator
   ADMIN_EMAIL=<administrator email>
   ADMIN_PASSWORD=<strong administrator password>
   ```

   Render supplies `PORT`; do not set it manually. Do not set `VITE_API_URL` in Render: the production frontend uses same-origin `/api` automatically. `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `CLIENT_URL` are only needed for local development.

   `DB_SSL_MODE=disable` is limited to Render's private network when using the Internal Database URL. For an external PostgreSQL URL, use `DB_SSL_MODE=verify-full` and set `DB_SSL_CA` to the server CA certificate (newlines may be written as `\\n`). This keeps certificate verification enabled. SSL parameters such as `sslmode` in `DATABASE_URL` are ignored so they cannot override this policy.

4. Use these Render service settings. The build command installs development dependencies because Tailwind and PostCSS are build-time dependencies:

   ```text
   Build Command: npm run install:all && npm run build
   Start Command: npm run start
   ```

5. After the first deploy, open the Render Web Service shell and run:

   ```text
   npm run db:init
   ```

`db:init` safely applies the idempotent schema and seed data. It does not delete tables, truncate records, or overwrite an existing administrator account. The production service listens on Render's `PORT` at `0.0.0.0`, trusts Render's proxy, serves SPA routes from the React build, returns JSON for unknown `/api/*` endpoints, and exposes `GET /api/health` for health checks.

## API

| Endpoint | Purpose |
| --- | --- |
| POST `/api/auth/login` | Sign in and set cookie |
| POST `/api/auth/logout` | Clear cookie |
| GET `/api/auth/me` | Current user |
| GET/POST `/api/employees` | List/create employees |
| GET/PUT/DELETE `/api/employees/:id` | Employee detail/update/delete |
| GET/POST `/api/departments` | List/create departments |
| PUT/DELETE `/api/departments/:id` | Department update/delete |
| GET `/api/dashboard/stats` | Dashboard aggregates |

Employee list query parameters: `page`, `limit` (5, 10, 20), `search`, `departmentId`, `status`, `sortOrder` (`asc`/`desc`).

## Design notes

Departments have a one-to-many relationship with employees. The foreign key is restrictive, so PostgreSQL blocks deleting assigned departments. The backend flow is routes -> middleware -> controller -> repository -> PostgreSQL. Authentication is verified from the HTTP-only cookie for every management endpoint. Employee pagination, filtering, and counting are all performed by SQL; React only requests the visible page.

## Containers

Set `DB_PASSWORD`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in your shell or an untracked root `.env` file. Run `docker compose up -d --build`, then initialize a new database with `docker compose exec app npm run db:init`. Back up the persistent `postgres_data` volume. Production cookies require HTTPS, so use an HTTPS reverse proxy in front of the app.

## Community and roadmap

See [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), and [SECURITY.md](SECURITY.md). Future contributions could improve accessibility, automated test coverage, deployment documentation, and administrator account management. Discuss proposed features in an issue first.

Run `npm run lint --prefix backend`, `npm run lint --prefix frontend`, `npm test --prefix backend`, and `npm test --prefix frontend` for the current checks. These smoke tests do not replace PostgreSQL-backed integration tests.

## Live demo

Demo URL: https://employee-management-system-1-myue.onrender.com (availability has not been verified from the current environment).
