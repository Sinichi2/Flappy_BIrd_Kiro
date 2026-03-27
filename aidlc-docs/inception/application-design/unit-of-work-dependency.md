# Flappy Kiro - Unit of Work Dependencies

## Dependency Matrix

| Unit | Depends On | Type |
|---|---|---|
| Unit 1: Frontend | Unit 2: Backend (at runtime via HTTP) | Runtime / Loose coupling |
| Unit 2: Backend | MySQL database (at runtime via connection pool) | Runtime |
| Unit 2: Backend | Unit 1: Frontend | None — backend has no dependency on frontend |

## Development Order

Units can be developed in parallel. However, for integration testing:

1. **Unit 2 (Backend + DB)** should be stood up first — provides the API that the frontend calls
2. **Unit 1 (Frontend)** can be developed independently using a mock/stub for the API, then integrated

## Integration Points

| Interface | Consumer | Provider | Protocol |
|---|---|---|---|
| `POST /scores` | Frontend (ScoreApiClient) | Backend (ScoreController) | HTTP/JSON |
| `GET /scores` | Frontend (ScoreApiClient) | Backend (ScoreController) | HTTP/JSON |
| MySQL queries | Backend (ScoreRepository) | MySQL (local) | TCP/MySQL protocol |

## Runtime Ports

| Service | Port |
|---|---|
| Backend API | 3001 |
| MySQL | 3306 |
| Frontend (static) | 8080 (or file:// for local dev) |
