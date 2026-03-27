# Flappy Kiro - Services

## Frontend Services

### GameService (orchestrator)
- **Purpose**: Orchestrates the full game session lifecycle
- **Responsibilities**:
  - Coordinate initialisation sequence: AssetLoader → ScreenManager → ScoreboardUI
  - Wire up GameCanvas, PhysicsEngine, WallManager, DifficultyController, CollisionDetector, AudioManager
  - On game start: receive username from ScreenManager, pass to GameCanvas.startGame()
  - On game end: receive final score, call ScoreApiClient.submitScore(), pass high score to ScreenManager.showGameOver()

### ScoreApiClient (frontend API client)
- **Purpose**: HTTP client for communicating with the backend REST API
- **Responsibilities**:
  - `submitScore(username, score)` → POST /scores
  - `fetchScoreboard()` → GET /scores (called lazily by ScoreboardUI only)
  - Handle HTTP errors and surface them to callers

---

## Backend Services

### ScoreService (business logic)
- **Purpose**: Encapsulates all score-related business rules
- **Responsibilities**:
  - Enforce upsert rule: only update DB if new score is higher than existing
  - Delegate persistence to ScoreRepository
  - Return ordered scoreboard data to controller

### Express App (server bootstrap)
- **Purpose**: Composes all backend middleware and routes into a runnable server
- **Responsibilities**:
  - Register security header middleware (SECURITY-04 equivalent for API: CORS, content-type)
  - Register request body parsing middleware
  - Register rate limiting middleware on POST /scores (SECURITY-11)
  - Mount ScoreRouter
  - Register global ErrorHandler as last middleware
  - Start HTTP server on configured port
