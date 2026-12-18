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

## Setup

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

## Submission notes

`postman/EmployeeManagement.postman_collection.json` has ready-to-import requests and a `baseUrl` variable. Put real screenshots into `screenshots/` after starting the app: capture Login, Dashboard, Employee Listing, Add, Edit, Detail, and Departments. No screenshots are included because this workspace did not have browser tooling or a running database during implementation.
