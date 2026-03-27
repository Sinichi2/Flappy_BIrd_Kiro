# Backend - Domain Entities

## Player (database row)

| Field | Type | Constraints | Description |
|---|---|---|---|
| `username` | VARCHAR(32) | PRIMARY KEY, NOT NULL | Unique player identifier |
| `score` | INT | NOT NULL, DEFAULT 0 | Player's personal best score |

## ScoreEntry (API response object)

| Field | Type | Description |
|---|---|---|
| `username` | string | Player's username |
| `score` | number | Player's highest recorded score |

## ScoreSubmission (API request body)

| Field | Type | Validation |
|---|---|---|
| `username` | string | Non-empty, max 32 chars, `/^[a-zA-Z0-9_]+$/` |
| `score` | number | Integer >= 0 |

## ApiError (error response)

| Field | Type | Description |
|---|---|---|
| `error` | string | Generic, user-safe error message |
