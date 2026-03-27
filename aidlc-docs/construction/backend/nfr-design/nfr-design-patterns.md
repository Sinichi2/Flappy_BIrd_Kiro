# Backend - NFR Design Patterns

## Pattern 1: Layered Middleware Stack (SECURITY-04, SECURITY-11)

Express middleware registered in this order:
1. `securityHeaders` — sets all required HTTP security headers on every response
2. `express.json({ limit: '1kb' })` — body parsing with size cap (SECURITY-05)
3. `cors` — restricted to allowed origins only
4. `rateLimiter` — applied to `POST /scores` route only
5. Route handlers
6. `errorHandler` — global error middleware (must be last)

## Pattern 2: Async Error Propagation (SECURITY-15)

`express-async-errors` is required at app entry point. This patches Express so any unhandled promise rejection in an async route handler is automatically forwarded to the global `errorHandler` middleware — no manual `try/catch` needed in every handler.

## Pattern 3: Parameterised Query Enforcement (SECURITY-05)

All SQL in `ScoreRepository` uses `mysql2` prepared statements with `?` placeholders. No string interpolation is used anywhere in query construction.

## Pattern 4: Structured Logging (SECURITY-03)

`winston` logger configured with:
- JSON format in production, simple format in development
- Log levels: `error`, `warn`, `info`
- Every log entry includes: `timestamp`, `level`, `message`
- Sensitive data (passwords, tokens) never passed to logger

## Pattern 5: Fail-Fast DB Startup

On server start, a test query is run against the MySQL pool. If it fails, the process exits with a non-zero code and a clear error message. This prevents the server from running in a broken state.
