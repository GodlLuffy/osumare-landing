# Technical Report: Approach & Algorithm Choices

## 1. Architecture Overview

The backend is structured as a layered **Express 5** ES module application with zero unnecessary third-party dependencies (only `express`):

- **`src/app.js`** — Express app factory separating route wiring from `app.listen()`, making the API directly testable in-process with `node:test`.
- **`src/server.js`** — Process bootstrap and graceful `SIGINT`/`SIGTERM` shutdown.
- **`src/config.js`** — Environment configuration with validation (`PORT`, `TOKEN_TTL_SECONDS`, `JWT_SECRET`).
- **`src/data/store.js`** — In-memory repository layer encapsulating `Map` storage and seed data so swapping in a database later requires minimal route changes.
- **`src/utils/`** — Custom `ApiError`, strict input validators, and Node `crypto` password hashing / token signing helpers.
- **`src/middleware/`** — Bearer token authentication, role/ownership authorization, malformed JSON handling, 404 fallback, and centralized error responses.
- **`src/routes/`** — Resource routers for `/auth` and `/tasks`.

## 2. Data Structure Choice: `Map` vs. Array

Rather than storing tasks and users in plain JavaScript arrays, the store uses ES `Map` instances:

- `tasks`: `Map<taskId, Task>`
- `users`: `Map<userId, User>`
- `usersByEmail`: `Map<normalizedEmail, User>` (secondary index)

| Operation | Array | `Map` |
| --- | --- | --- |
| Lookup by ID (`GET /tasks/:id`, `PUT`, `DELETE`) | $O(n)$ | **$O(1)$ average** |
| Lookup user by email (`login` / duplicate check) | $O(n)$ | **$O(1)$ average** |
| Insert (`POST /tasks`) | $O(1)$ amortized | **$O(1)$ average** |
| Delete by ID (`DELETE /tasks/:id`) | $O(n)$ shift | **$O(1)$ average** |
| List all tasks (`GET /tasks`) | $O(n)$ | $O(n)$ |

Task and user IDs are generated with `crypto.randomUUID()` so deletions never cause ID collisions or reveal sequential record counts.

## 3. Filtering, Sorting, and Pagination Algorithm

On `GET /tasks`, the handler executes a clear single pipeline:

1. **Query validation** — Rejects invalid enums (`status`, `priority`, `sortBy`, `order`) or malformed pagination numbers (`page < 1`, `limit` outside `1..100`) with `400 Bad Request`.
2. **Filter & search ($O(n)$)** — Filters sequentially by `status`, `priority`, and case-insensitive substring match across `title` and `description`.
3. **Comparator sort ($O(m \log m)$ where $m \le n$)** — Uses V8's stable TimSort via `Array.prototype.sort` with domain-aware comparators:
   - `priority`: rank map `{ low: 1, medium: 2, high: 3 }` (so `high > medium > low`, not alphabetical).
   - `status`: workflow rank map `{ pending: 1, 'in-progress': 2, completed: 3 }`.
   - `title`: locale-aware `localeCompare`.
   - `createdAt` / `updatedAt`: numeric UTC epoch comparison.
4. **Slice pagination ($O(\text{limit})$)** — Computes `startIndex = (page - 1) * limit`, slices `[startIndex, startIndex + limit)`, and returns metadata (`page`, `limit`, `total`, `totalPages`, `hasNextPage`, `hasPrevPage`).

Overall complexity for `GET /tasks` is **$O(n + m \log m)$ time** and **$O(m)$ auxiliary space**, which is optimal for an unsorted in-memory dataset with arbitrary query combinations.

## 4. Security & Auth Choices (Bonus Requirement)

To implement authentication and authorization with **no external crypto packages**:

- **Password hashing**: `crypto.scryptSync` with a unique 16-byte random salt per user (`salt:hexDerivedKey`), compared using `crypto.timingSafeEqual` to prevent timing attacks.
- **Stateless Bearer tokens**: Compact HS256 JWT-format tokens (`header.payload.signature`) signed with `crypto.createHmac('sha256', secret)` and verified with `crypto.timingSafeEqual`, explicit `alg`/`typ` checks, and `exp` timestamp expiration.
- **Secret management**: Reads `JWT_SECRET` from environment variables; falls back to an ephemeral `crypto.randomBytes(32)` value per run if unset so no static secret is committed to source control.
- **Authorization policy**:
  - Public read on `GET /tasks` and `GET /tasks/:id` so basic assignment checks work out of the box.
  - Authenticated write on `POST /tasks`.
  - Owner-or-`admin` authorization on `PUT /tasks/:id` and `DELETE /tasks/:id` (`403 Forbidden` otherwise).
- **Hardening**: `x-powered-by` disabled, `100kb` JSON body limit, security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`), and malformed JSON caught cleanly as `400`.

## 5. Error Handling & Validation

- Custom `ApiError(statusCode, message, details)` standardizes expected errors (`400`, `401`, `403`, `404`, `409`).
- A centralized Express error middleware maps malformed `express.json()` payloads to `400`, `ApiError` instances to their exact status and details array, and unexpected exceptions to a safe `500` message without leaking stack traces.
- Validation trims string fields, enforces length bounds (`title <= 120`, `description <= 1000`), validates enums, checks email format, and prevents unexpected body shapes (arrays/nulls).

## 6. Known Limitations & Scaling Path

- **Persistence**: In-memory `Map` data resets on server restart. Replacing `src/data/store.js` with a PostgreSQL/MongoDB repository keeps routes unchanged.
- **Search & indexing**: Linear substring search works well up to tens of thousands of tasks; larger workloads should use indexed database queries or full-text search.
- **Token revocation**: Stateless tokens stay valid until `exp`. Production deployments should add short-lived access tokens paired with revocable refresh tokens and rate limiting on `/auth/login`.
- **Single-process secret**: Set a stable `JWT_SECRET` environment variable across instances when scaling horizontally.
