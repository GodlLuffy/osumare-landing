# Osumare Tasks API Documentation

Base URL: `http://localhost:3000`

All responses are returned as JSON with `Content-Type: application/json`.

## Authentication Model

- `GET /health`, `GET /tasks`, and `GET /tasks/:id` are **public**.
- `GET /auth/me` and `POST /tasks` require a valid Bearer token:
  ```http
  Authorization: Bearer <token>
  ```
- `PUT /tasks/:id` and `DELETE /tasks/:id` require a valid Bearer token **and** authorization: the caller must either **own the task** (`task.ownerId === user.id`) or hold the **`admin`** role.

### Seeded Development Accounts

| Role | Email | Password |
| --- | --- | --- |
| `admin` | `admin@osumare.local` | `Admin@123` |
| `user` | `user@osumare.local` | `User@123` |

---

## Status Codes

| Code | Meaning |
| --- | --- |
| `200 OK` | Request succeeded |
| `201 Created` | Resource created |
| `400 Bad Request` | Validation error, invalid query params, or malformed JSON |
| `401 Unauthorized` | Missing, invalid, or expired Bearer token / bad credentials |
| `403 Forbidden` | Authenticated, but lacking ownership or admin role |
| `404 Not Found` | Task or route does not exist |
| `409 Conflict` | Duplicate email on registration |
| `500 Internal Server Error` | Unexpected server error |

---

## Health Check

### `GET /health`

Response `200 OK`:
```json
{
  "status": "ok",
  "uptime": 12.43,
  "timestamp": "2026-12-28T20:30:00.000Z"
}
```

---

## Authentication Endpoints

### `POST /auth/register`

Creates a new account with role `user` and returns a signed Bearer token.

Request body:
```json
{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "password": "Password@123"
}
```

Response `201 Created`:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 3600,
  "user": {
    "id": "user-...",
    "name": "Priya Sharma",
    "email": "priya@example.com",
    "role": "user",
    "createdAt": "2026-12-28T20:30:00.000Z"
  }
}
```

### `POST /auth/login`

Request body:
```json
{
  "email": "user@osumare.local",
  "password": "User@123"
}
```

Response `200 OK`:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 3600,
  "user": {
    "id": "user-demo",
    "name": "Demo Member",
    "email": "user@osumare.local",
    "role": "user",
    "createdAt": "2026-12-20T09:00:00.000Z"
  }
}
```

### `GET /auth/me`

Requires `Authorization: Bearer <token>`.

Response `200 OK`:
```json
{
  "user": {
    "id": "user-demo",
    "name": "Demo Member",
    "email": "user@osumare.local",
    "role": "user",
    "createdAt": "2026-12-20T09:00:00.000Z"
  }
}
```

---

## Task Resource Schema

```json
{
  "id": "task-101",
  "title": "Audit landing page hero assets",
  "description": "Verify hero WebP compression, dimensions, and skyline contrast across viewports.",
  "status": "completed",
  "priority": "high",
  "ownerId": "user-admin",
  "createdAt": "2026-12-21T08:30:00.000Z",
  "updatedAt": "2026-12-21T12:15:00.000Z"
}
```

Allowed values:
- `status`: `pending` (default), `in-progress`, `completed`
- `priority`: `low`, `medium` (default), `high`

---

## Task Endpoints

### `GET /tasks`

Lists all tasks with optional filtering, full-text substring search, sorting, and pagination.

Query parameters:

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | enum | — | Filter by `pending`, `in-progress`, or `completed` |
| `priority` | enum | — | Filter by `low`, `medium`, or `high` |
| `search` | string | — | Case-insensitive match on `title` or `description` |
| `sortBy` | enum | `createdAt` | One of `createdAt`, `updatedAt`, `title`, `status`, `priority` |
| `order` | enum | `desc` | `asc` or `desc` |
| `page` | integer | `1` | Positive page number (`>= 1`) |
| `limit` | integer | `10` | Items per page (`1`–`100`) |

Example request:
```http
GET /tasks?status=pending&sortBy=priority&order=desc&page=1&limit=2
```

Response `200 OK`:
```json
{
  "data": [
    {
      "id": "task-104",
      "title": "Add pagination support to task listing",
      "description": "Implement page and limit query parameters with total count metadata.",
      "status": "pending",
      "priority": "medium",
      "ownerId": "user-admin",
      "createdAt": "2026-12-24T07:45:00.000Z",
      "updatedAt": "2026-12-24T07:45:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 2,
    "total": 2,
    "totalPages": 1,
    "hasNextPage": false,
    "hasPrevPage": false
  },
  "sort": {
    "sortBy": "priority",
    "order": "desc"
  }
}
```

### `GET /tasks/:id`

Response `200 OK`:
```json
{
  "data": {
    "id": "task-101",
    "title": "Audit landing page hero assets",
    "description": "Verify hero WebP compression, dimensions, and skyline contrast across viewports.",
    "status": "completed",
    "priority": "high",
    "ownerId": "user-admin",
    "createdAt": "2026-12-21T08:30:00.000Z",
    "updatedAt": "2026-12-21T12:15:00.000Z"
  }
}
```

Response `404 Not Found`:
```json
{
  "error": "Task not found with id: task-999"
}
```

### `POST /tasks`

Requires `Authorization: Bearer <token>`.

Request body (`title` and `description` required; `status` and `priority` optional):
```json
{
  "title": "Prepare sprint demo",
  "description": "Walk through responsive landing page and CRUD task API.",
  "status": "pending",
  "priority": "high"
}
```

Response `201 Created`:
```json
{
  "data": {
    "id": "task-5f4c...",
    "title": "Prepare sprint demo",
    "description": "Walk through responsive landing page and CRUD task API.",
    "status": "pending",
    "priority": "high",
    "ownerId": "user-demo",
    "createdAt": "2026-12-28T20:30:00.000Z",
    "updatedAt": "2026-12-28T20:30:00.000Z"
  }
}
```

Validation error `400 Bad Request`:
```json
{
  "error": "Validation failed.",
  "details": [
    "title is required and must be a non-empty string.",
    "description is required and must be a non-empty string."
  ]
}
```

### `PUT /tasks/:id`

Requires `Authorization: Bearer <token>` and ownership or `admin` role. Provide at least one of `title`, `description`, `status`, or `priority`.

Request body:
```json
{
  "status": "completed",
  "priority": "medium"
}
```

Response `200 OK`:
```json
{
  "data": {
    "id": "task-103",
    "title": "Draft REST API documentation",
    "description": "Document every endpoint, request body schema, status code, and curl example.",
    "status": "completed",
    "priority": "medium",
    "ownerId": "user-demo",
    "createdAt": "2026-12-23T10:00:00.000Z",
    "updatedAt": "2026-12-28T20:31:00.000Z"
  }
}
```

Forbidden error `403 Forbidden`:
```json
{
  "error": "You can only update tasks that you own unless you are an admin."
}
```

### `DELETE /tasks/:id`

Requires `Authorization: Bearer <token>` and ownership or `admin` role.

Response `200 OK`:
```json
{
  "message": "Task deleted successfully.",
  "data": {
    "id": "task-103",
    "title": "Draft REST API documentation",
    "description": "Document every endpoint, request body schema, status code, and curl example.",
    "status": "completed",
    "priority": "medium",
    "ownerId": "user-demo",
    "createdAt": "2026-12-23T10:00:00.000Z",
    "updatedAt": "2026-12-28T20:31:00.000Z"
  }
}
```
