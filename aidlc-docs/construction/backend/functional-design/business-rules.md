# Backend - Business Rules

## Input Validation Rules (SECURITY-05)

- **BR-B01**: `username` must be a non-empty string, max 32 characters, matching `/^[a-zA-Z0-9_]+$/`
- **BR-B02**: `score` must be an integer >= 0
- **BR-B03**: Any request failing validation returns HTTP 400 with a descriptive (but non-sensitive) error message
- **BR-B04**: Request body size is limited to 1kb (prevents oversized payload attacks)

## Score Persistence Rules

- **BR-B05**: Each username maps to exactly one row in the `players` table (username is the primary key)
- **BR-B06**: A new score only updates the stored value if it is strictly greater than the existing score
- **BR-B07**: If the username does not exist, a new row is inserted

## Scoreboard Rules

- **BR-B08**: Scoreboard returns all players ordered by score ascending (lowest first)
- **BR-B09**: No pagination required (local game, small dataset)

## Security Rules

- **BR-B10**: All SQL queries use parameterised statements — no string concatenation (SECURITY-05)
- **BR-B11**: Error responses to clients contain only generic messages — no stack traces, SQL errors, or internal paths (SECURITY-09, SECURITY-15)
- **BR-B12**: All errors are logged server-side with full detail before sending generic response (SECURITY-03)
- **BR-B13**: Rate limiting applied to `POST /scores`: max 10 requests per minute per IP (SECURITY-11)
- **BR-B14**: CORS restricted to `http://localhost:8080` and `null` (file:// origin for local dev) only
