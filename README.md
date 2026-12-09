# Todo Manager API

A REST API for managing tasks, built with Node.js, Express, PostgreSQL and Prisma.
Users register, log in with JWT authentication, and manage only their own tasks.

## Tech stack
Node.js, Express, PostgreSQL, Prisma 7, JWT, bcryptjs, Zod

## Setup

1. Clone the repo and install dependencies:
   ```
   npm install
   ```
2. Create a PostgreSQL database named `todo_manager_db`.
3. Copy `.env.example` to `.env` and fill in your values.
4. Apply the migrations and generate the Prisma client:
   ```
   npx prisma migrate deploy
   npx prisma generate
   ```
5. Start the server:
   ```
   npm run dev
   ```

The API runs on http://localhost:3000

## Endpoints

### Auth
| Method | Route | Description |
|---|---|---|
| POST | /auth/register | Create an account |
| POST | /auth/login | Log in and receive a token |
| POST | /auth/logout | Clear the auth cookie |

### Tasks (require a token)
Send the token as `Authorization: Bearer <token>`.

| Method | Route | Description |
|---|---|---|
| POST | /tasks | Create a task |
| GET | /tasks | List your tasks |
| GET | /tasks/:id | Get one of your tasks |
| PUT | /tasks/:id | Update one of your tasks |
| DELETE | /tasks/:id | Delete one of your tasks |

## Task fields
`title` (required), `description`, `completed` (boolean), `priority` (`LOW`, `MEDIUM`, `HIGH`)

## Status codes
200 OK, 201 Created, 204 No Content, 400 validation error, 401 unauthorized, 404 not found, 409 conflict, 500 server error

## Project structure
```
index.js
prisma/        schema and migrations
src/
  config/        database connection
  controllers/   request and response handling
  services/      database logic
  routes/        route definitions
  middleware/    auth, validation, error handling
  validators/    Zod schemas
  utils/         token generation
```