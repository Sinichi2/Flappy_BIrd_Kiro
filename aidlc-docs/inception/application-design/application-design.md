# Flappy Kiro - Application Design

## Overview

Flappy Kiro is a two-unit system:
- **Unit 1 — Frontend Game**: Browser-based HTML5 Canvas game (vanilla JS)
- **Unit 2 — Backend API + DB**: Node.js/Express REST API backed by a local MySQL database

---

## Components

### Frontend

| Component | Purpose |
|---|---|
| GameCanvas | Canvas rendering surface and game loop host |
| PhysicsEngine | Ghosty gravity and flap physics |
| WallManager | Wall pair spawning, scrolling, recycling |
| DifficultyController | Speed progression based on score |
| CollisionDetector | AABB collision detection |
| AssetLoader | Loads ghosty.png, jump.wav, game_over.wav |
| AudioManager | Plays sound effects |
| ScoreboardUI | Lazy-loaded scoreboard DOM component |
| ScreenManager | Controls start / game / game-over screen visibility |
| GameService | Orchestrates full game session lifecycle |
| ScoreApiClient | HTTP client for backend REST API |

### Backend

| Component | Purpose |
|---|---|
| Express App | Server bootstrap, middleware, route mounting |
| ScoreRouter | HTTP route definitions |
| ScoreController | Request validation and response handling |
| ScoreService | Business logic (upsert rule, scoreboard ordering) |
| ScoreRepository | MySQL data access (parameterised queries) |
| DatabaseConnection | MySQL2 connection pool |
| Logger | Structured logging (SECURITY-03) |
| ErrorHandler | Global error middleware (SECURITY-15) |

---

## Key Method Signatures

See `component-methods.md` for full signatures. Key methods:

- `GameCanvas.startGame(username)` / `endGame()`
- `PhysicsEngine.flap()` / `update(dt)` / `getBounds()`
- `WallManager.update(dt, speed)` / `checkPassed(ghostyX)`
- `CollisionDetector.check(ghosty, walls, canvasHeight)`
- `ScoreApiClient.submitScore(username, score)` / `fetchScoreboard()`
- `ScoreController.submitScore(req, res, next)` / `getScoreboard(req, res, next)`
- `ScoreService.upsertScore(username, score)` / `getScoreboard()`
- `ScoreRepository.upsert(username, score)` / `findAllOrderedByScore()`

---

## Services

### Frontend
- **GameService**: Orchestrates init sequence and game session lifecycle
- **ScoreApiClient**: Lazy HTTP calls to backend (submit score, fetch scoreboard)

### Backend
- **ScoreService**: Upsert rule enforcement, scoreboard retrieval
- **Express App**: Middleware stack (rate limiting, CORS, body parsing, error handling)

---

## Component Dependencies

### Frontend
```
GameService
  +-- AssetLoader
  +-- ScreenManager --> ScoreboardUI --> ScoreApiClient
  +-- GameCanvas
        +-- PhysicsEngine
        +-- WallManager --> DifficultyController
        +-- CollisionDetector
        +-- AudioManager
```

### Backend
```
Express App
  +-- ScoreRouter --> ScoreController --> ScoreService --> ScoreRepository --> DatabaseConnection
  +-- ErrorHandler --> Logger
```

---

## Cross-Unit Communication

```
Browser                     Backend (localhost:3001)        MySQL (localhost:3306)
  |                               |                               |
  |-- POST /scores -------------> |                               |
  |   { username, score }         |-- INSERT/UPDATE scores -----> |
  |                               |                               |
  |-- GET /scores ---------------> |                               |
  |                               |-- SELECT * ORDER BY score --> |
  |<-- [ {username, score}, ... ] |                               |
```

---

## Data Flow Summaries

**Game Session**: User enters username → game loop runs → collision → score submitted to backend → game over screen shown

**Scoreboard (Lazy)**: User views start screen → ScoreboardUI.show() triggered on demand → GET /scores → MySQL query → DOM rendered

---

## Security Compliance Summary (Application Design Stage)

| Rule | Status | Notes |
|---|---|---|
| SECURITY-01 | N/A | Local MySQL, no cloud storage |
| SECURITY-02 | N/A | No load balancer/API gateway/CDN |
| SECURITY-03 | Compliant | Logger component defined for backend |
| SECURITY-04 | Compliant | Security headers planned in Express App middleware |
| SECURITY-05 | Compliant | ScoreController responsible for input validation |
| SECURITY-06 | N/A | No IAM/cloud policies |
| SECURITY-07 | N/A | No cloud network config |
| SECURITY-08 | N/A | No user auth/sessions |
| SECURITY-09 | Compliant | ErrorHandler returns generic messages; no default credentials in design |
| SECURITY-10 | Planned | Lock files to be enforced at code generation |
| SECURITY-11 | Compliant | Rate limiting middleware planned in Express App |
| SECURITY-12 | N/A | No password-based auth |
| SECURITY-13 | N/A | No CI/CD pipeline or external CDN |
| SECURITY-14 | N/A | No cloud alerting infrastructure |
| SECURITY-15 | Compliant | Global ErrorHandler component defined |
