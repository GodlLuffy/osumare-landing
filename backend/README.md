# Osumare Tasks RESTful API

A clean Node.js + **Express 5** in-memory RESTful API for managing tasks, featuring input validation, structured error handling, pagination, sorting/filtering, search, and JWT-style Bearer authentication with owner/admin authorization.

> **Note:** The assignment PDF states *"AI copied codes will be not be accepted."* Please review, understand, and customize this codebase so your submission reflects your own work.

## Requirements

- Node.js `>= 20.0.0` (tested on Node `24.19.0`)
- npm

## Running Locally

```bash
cd backend
npm install
npm start
```

Development auto-reload:
```bash
npm run dev
```

The server starts on `http://localhost:3000` (override via `PORT`).

### Environment Variables

See `.env.example`:
- `PORT` — HTTP port (default: `3000`)
- `JWT_SECRET` — HMAC-SHA256 signing secret (if unset, a random secret is generated on startup and tokens reset on restart)
- `TOKEN_TTL_SECONDS` — Token lifetime in seconds (default: `3600`)
- `CORS_ORIGIN` — Allowed CORS origin (default: `*`)

## Automated Tests

```bash
npm test
```

Runs the full `node:test` integration suite covering health checks, CRUD operations, pagination, sorting, filtering, authentication, authorization (`401`/`403`), validation (`400`), malformed JSON (`400`), and missing resources (`404`).

## Testing with `curl`

### 1. List tasks (public, paginated & sorted)
```bash
curl "http://localhost:3000/tasks?page=1&limit=2&sortBy=priority&order=desc"
```

### 2. Filter and search tasks (public)
```bash
curl "http://localhost:3000/tasks?status=pending&search=pagination"
```

### 3. Get a single task (public)
```bash
curl http://localhost:3000/tasks/task-101
```

### 4. Log in to get a Bearer token
Demo accounts seeded on startup:
- Admin: `admin@osumare.local` / `Admin@123`
- User: `user@osumare.local` / `User@123`

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"user@osumare.local\",\"password\":\"User@123\"}"
```

### 5. Create a task (authenticated)
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d "{\"title\":\"Prepare release notes\",\"description\":\"Summarize frontend and API updates.\",\"priority\":\"high\"}"
```

### 6. Update a task (owner or admin)
```bash
curl -X PUT http://localhost:3000/tasks/<TASK_ID> \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d "{\"status\":\"in-progress\"}"
```

### 7. Delete a task (owner or admin)
```bash
curl -X DELETE http://localhost:3000/tasks/<TASK_ID> \
  -H "Authorization: Bearer <TOKEN>"
```

## Documentation

- [API Documentation](docs/API.md) — full endpoint specs, query params, status codes, and sample payloads
- [Approach & Algorithm Report](REPORT.md) — data structure choices, complexity analysis, auth design, and scaling notes
