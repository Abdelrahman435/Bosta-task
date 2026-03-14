# Library Management API (Bosta Task)

A Node.js + TypeScript REST API for managing books, borrowers, and borrowing lifecycle.

## 🔍 Overview

This project is a library inventory system with features:

- Book management: create/read/update/delete/search
- Borrower management: create/read/update/delete
- Borrowing operations: checkout, return, overdue and period reporting
- CSV export for overdue and period reports
- Basic auth security on /api routes
- API docs with Swagger UI at `/api-docs`
- Validation via Zod schemas
- Rate limiting, security headers, CORS, HPP, compression
- PostgreSQL DB with real transactions

## ✅ What’s done

1. **Books module**
   - Endpoints: `GET /api/books`, `POST /api/books`, `GET /api/books/:id`, `PATCH /api/books/:id`, `DELETE /api/books/:id`, `GET /api/books/search`.
   - Search supports title/author/category case-insensitive, partial.

2. **Borrowers module**
   - Endpoints: `GET /api/borrowers`, `POST /api/borrowers`, `GET /api/borrowers/:id`, `PATCH /api/borrowers/:id`, `DELETE /api/borrowers/:id`.

3. **Borrowings module**
   - Endpoints: `POST /api/borrowings/checkout`, `POST /api/borrowings/return`, `GET /api/borrowings/borrower/:borrowerId`,
   - `GET /api/borrowings/overdue`, `GET /api/borrowings/overdue/export`, `GET /api/borrowings/period`, `GET /api/borrowings/period/export`.
   - Business rules:
     - A book cannot be checked out if `available_quantity <= 0`.
     - Borrower cannot checkout same book twice simultaneously.
     - Transactions for inventory lock and borrow record updates.

4. **Validation & error handling**
   - Zod schemas for all DTOs.
   - Global error middleware for structured JSON returns (`statusCode`, `message`, `errors`).
   - ApiError utility classes (400/404/409/500).

5. **Security + middleware**
   - `helmet`, `express-rate-limit`, `hpp`, `cors`, `compression`, `cookie-parser`, `morgan`.
   - Proxy trust set for consistent rate-limit behavior.
   - Basic auth using env variables.

6. **Swagger docs**
   - `src/swagger.ts` with OpenAPI schema.
   - Exposed at `/api-docs`.

7. **Unit tests (Jest)**
   - `src/modules/books/books.schema.test.ts`
   - `src/modules/borrowers/borrowers.schema.test.ts`
   - `src/modules/borrowings/borrowings.schema.test.ts`
   - `src/modules/borrowings/borrowings.service.test.ts`

## 🗂️ Database schema (PostgreSQL)

`db/init.sql` setup:

```sql
CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  category VARCHAR(255) NOT NULL,
  isbn VARCHAR(20),
  quantity INT NOT NULL CHECK (quantity >= 0),
  available_quantity INT NOT NULL CHECK (available_quantity >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE borrowers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  membership_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE borrowings (
  id SERIAL PRIMARY KEY,
  borrower_id INT NOT NULL REFERENCES borrowers(id) ON DELETE CASCADE,
  book_id INT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  checkout_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  due_date TIMESTAMPTZ NOT NULL,
  returned_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

## 🧠 Database ERD (Mermaid)

```mermaid
erDiagram
  BOOKS ||..|| BORROWINGS : "1 to many"
  BORROWERS ||..|| BORROWINGS : "1 to many"

  BOOKS {
    int id PK
    string title
    string author
    string category
    string isbn
    int quantity
    int available_quantity
    datetime created_at
    datetime updated_at
  }

  BORROWERS {
    int id PK
    string name
    string email
    date membership_date
    datetime created_at
    datetime updated_at
  }

  BORROWINGS {
    int id PK
    int borrower_id FK
    int book_id FK
    datetime checkout_date
    datetime due_date
    datetime returned_date
    datetime created_at
    datetime updated_at
  }
```

## 🚀 Run locally

1. `git clone <repo>`
2. `cd "e:\Node.js\Bosta task"`
3. `npm install`
4. Set env vars:
   - `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`
   - `BASIC_AUTH_USER`, `BASIC_AUTH_PASS` (for local, you can use `admin` / `password`)
5. `npm run db:init` (or run SQL script manually)
6. `npm run dev` (development) or `npm start` (production)

API base: `http://localhost:3000/api`
Swagger: `http://localhost:3000/api-docs`

## 🐳 Run with Docker

This project includes `Dockerfile` and `docker-compose.yml`.

1. Build and start containers:
   - `docker compose up --build`

2. Environment (docker-compose binds):
   - API: `http://localhost:3000`
   - Swagger: `http://localhost:3000/api-docs`

3. To seed DB on startup, use `docker-compose.yml` with `command` or run:
   - `docker compose exec app npm run db:init`

4. Stop and remove containers:
   - `docker compose down`

5. Configure env in `docker-compose.yml`:
   - `POSTGRES_HOST=postgres`
   - `POSTGRES_DB=library`
   - `POSTGRES_USER=postgres`
   - `POSTGRES_PASSWORD=postgres`
   - `BASIC_AUTH_USER=admin`
   - `BASIC_AUTH_PASS=admin`

If you need the database reset, `docker compose down -v` removes volumes.

## 🧪 Tests

- `npm run test` (Jest)
- `npm run test:quick` (legacy schema test chain)

## 🛠️ Notes

- No real UI in this repo; API-only service.
- Rate-limits apply only on `/api` (checkout, return, etc.).
- Period/overdue endpoints are read-only.
- OpenAPI docs may be augmented from route code via jsdoc and swagger-jsdoc in future.
