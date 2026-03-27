# Flappy Kiro - Units of Work

## Unit 1: Frontend Game

- **Name**: `frontend`
- **Description**: Browser-based HTML5 Canvas game — all game mechanics, UI screens, asset loading, and backend API communication
- **Tech Stack**: HTML5, CSS3, Vanilla JavaScript
- **Directory**: `frontend/`
- **Deployable**: Served as static files via a local HTTP server (or directly from `frontend/index.html`)

### Responsibilities
- Game loop (60 FPS via `requestAnimationFrame`)
- Ghosty physics (gravity, flap impulse)
- Wall spawning, scrolling, recycling
- Collision detection (AABB)
- Score tracking and difficulty progression
- Start screen (title, username input, Start button)
- Scoreboard UI (lazy-loaded from backend)
- Game Over screen (current score, personal high score, Restart)
- Asset loading (ghosty.png, jump.wav, game_over.wav)
- HTTP calls to backend API (submit score, fetch scoreboard)

### Key Components
GameCanvas, PhysicsEngine, WallManager, DifficultyController, CollisionDetector, AssetLoader, AudioManager, ScoreboardUI, ScreenManager, GameService, ScoreApiClient

---

## Unit 2: Backend API + Database

- **Name**: `backend`
- **Description**: Node.js/Express REST API with MySQL persistence for player scores
- **Tech Stack**: Node.js, Express, MySQL2, local MySQL database
- **Directory**: `backend/`
- **Deployable**: Node.js process running on `localhost:3001`

### Responsibilities
- REST API endpoints: `POST /scores`, `GET /scores`
- Input validation and sanitisation on all endpoints
- Upsert logic: only update score if new score is higher
- Scoreboard retrieval ordered ascending by score
- MySQL schema: `players` table (`username` PK, `score`)
- Structured logging (SECURITY-03)
- Global error handling with generic client responses (SECURITY-15)
- Rate limiting on score submission (SECURITY-11)
- Security headers middleware (SECURITY-04)
- Dependency pinning via `package-lock.json` (SECURITY-10)

### Key Components
Express App, ScoreRouter, ScoreController, ScoreService, ScoreRepository, DatabaseConnection, Logger, ErrorHandler

---

## Code Organisation Strategy

```
/aidlc-workshop/
  frontend/
    index.html
    css/
      style.css
    js/
      main.js              # entry point — GameService bootstrap
      game/
        GameCanvas.js
        PhysicsEngine.js
        WallManager.js
        DifficultyController.js
        CollisionDetector.js
      ui/
        ScreenManager.js
        ScoreboardUI.js
      assets/
        AssetLoader.js
        AudioManager.js
      api/
        ScoreApiClient.js
  backend/
    package.json
    package-lock.json
    server.js              # Express app bootstrap
    src/
      routes/
        scoreRoutes.js
      controllers/
        scoreController.js
      services/
        scoreService.js
      repositories/
        scoreRepository.js
      db/
        connection.js
      middleware/
        errorHandler.js
        rateLimiter.js
        securityHeaders.js
      utils/
        logger.js
    db/
      schema.sql           # MySQL schema initialisation script
