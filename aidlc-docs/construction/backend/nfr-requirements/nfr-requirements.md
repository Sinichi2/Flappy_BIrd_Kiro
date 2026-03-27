# Backend - NFR Requirements

## Performance

| Requirement | Value |
|---|---|
| Scoreboard response time | < 200ms on localhost |
| Score submission response time | < 200ms on localhost |
| Concurrent connections | 10 (local dev; MySQL pool size = 5) |

## Security

| Rule | Requirement |
|---|---|
| SECURITY-03 | Structured logging on every request and error (timestamp, level, message) |
| SECURITY-04 | HTTP security headers on all responses: `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` |
| SECURITY-05 | All inputs validated and sanitised before processing; parameterised SQL only |
| SECURITY-09 | Generic error messages to clients; no stack traces, SQL errors, or internal paths |
| SECURITY-10 | All dependencies pinned with exact versions; `package-lock.json` committed |
| SECURITY-11 | Rate limiting on `POST /scores`: max 10 req/min per IP |
| SECURITY-15 | Global Express error handler; all async route handlers use try/catch or `express-async-errors` |

## Reliability

- MySQL connection pool with automatic reconnect
- Server startup fails fast if DB connection cannot be established (fail-closed)
- All route handlers are async-safe (unhandled rejections caught by global handler)

## Maintainability

- Layered architecture: routes → controller → service → repository
- No business logic in route handlers or repository layer
- Environment configuration via `.env` file (DB credentials, port, rate limit)
