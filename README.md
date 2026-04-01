# Finance Data Processing and Access Control Backend

Node.js + Express + TypeScript backend for finance dashboard APIs.

## Tech Stack
- Node.js
- Express
- TypeScript
- pnpm
- Zod (validation)
- JSON file persistence (`src/data/db.json`)

## Features Implemented
- User and role management (`Viewer`, `Analyst`, `Admin`)
- User status management (`active`, `inactive`)
- Role-based access control middleware
- Financial records CRUD with filtering and pagination
- Dashboard summary and monthly trend APIs
- Input validation and structured error responses
- Persistent storage through JSON file

## Mock Authentication
All `/api/*` routes require `x-user-id` header.

Seed user ids:
- `u_admin`
- `u_analyst`
- `u_viewer`

## API Endpoints
- `GET /health`
- `GET /api/me`
- `GET /api/users` (Admin)
- `POST /api/users` (Admin)
- `PATCH /api/users/:id` (Admin)
- `GET /api/records` (Viewer/Analyst/Admin)
- `GET /api/records/:id` (Viewer/Analyst/Admin)
- `POST /api/records` (Admin)
- `PATCH /api/records/:id` (Admin)
- `DELETE /api/records/:id` (Admin)
- `GET /api/dashboard/summary` (Viewer/Analyst/Admin)
- `GET /api/dashboard/trends/monthly` (Viewer/Analyst/Admin)

### Records Filtering Query Params
- `type`: `income` or `expense`
- `category`: string
- `from`: date (`YYYY-MM-DD`)
- `to`: date (`YYYY-MM-DD`)
- `search`: text search on `notes` and `category`
- `page`: number (default `1`)
- `limit`: number (default `10`, max `100`)

## Run Locally
```bash
pnpm install
pnpm dev
```

Production build:
```bash
pnpm build
pnpm start
```

## Assumptions and Trade-offs
- Used JSON file persistence for simplicity and faster evaluation setup.
- Authentication is mocked through `x-user-id` header (no JWT/session) to keep scope focused on backend architecture, RBAC, and business logic.
- For production, a real database, auth layer, and audit logs should be added.
