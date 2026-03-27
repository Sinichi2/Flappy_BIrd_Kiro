# Backend - Logical Components

## Security Headers Middleware
- Sets on every response: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Content-Security-Policy: default-src 'none'`
- Registered as first middleware in the stack

## Rate Limiter Middleware
- `express-rate-limit` instance: 10 requests per 60-second window per IP
- Applied only to `POST /scores`
- Returns HTTP 429 with generic message on limit exceeded

## CORS Middleware
- Allowed origins: `http://localhost:8080`, `null` (file:// for local dev)
- Allowed methods: `GET`, `POST`
- Credentials: false

## Global Error Handler
- Last middleware registered in Express
- Receives `(err, req, res, next)` signature
- Logs full error via `logger.error`
- Returns `{ error: 'Internal server error' }` with HTTP 500 to client
- Never exposes stack trace, SQL error, or internal path

## MySQL Connection Pool
- `mysql2/promise` pool with `connectionLimit: 5`
- Configured from `.env`: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
- Exported as singleton; imported by `ScoreRepository`
