# Flappy Kiro - Unit of Work Story Map

## Unit 1: Frontend Game

| Scenario / Requirement | Component(s) |
|---|---|
| Ghosty moves right and descends automatically | PhysicsEngine, GameCanvas |
| Spacebar causes Ghosty to ascend (flap) | PhysicsEngine, GameCanvas |
| Walls scroll from right to left with random gap heights | WallManager |
| Each wall pass awards 1 point | WallManager, GameCanvas |
| Collision with wall or ground ends game | CollisionDetector, GameCanvas |
| Speed increases as score increases | DifficultyController, WallManager |
| ghosty.png sprite rendered | AssetLoader, GameCanvas |
| jump.wav plays on flap | AudioManager |
| game_over.wav plays on collision | AudioManager |
| Start screen with title and Start button | ScreenManager |
| Username prompt before game starts | ScreenManager |
| Scoreboard shown on start screen (lazy loaded) | ScoreboardUI, ScoreApiClient |
| Scoreboard ranked ascending (lowest → highest) | ScoreboardUI |
| Game Over screen with current score + high score | ScreenManager |
| Restart button returns to start screen | ScreenManager |
| Score submitted to backend on game over | ScoreApiClient, GameService |

## Unit 2: Backend API + Database

| Scenario / Requirement | Component(s) |
|---|---|
| Accept score submission (POST /scores) | ScoreRouter, ScoreController |
| Validate username and score inputs | ScoreController |
| Only update score if new score is higher (upsert) | ScoreService, ScoreRepository |
| Return scoreboard ordered ascending by score (GET /scores) | ScoreController, ScoreService, ScoreRepository |
| MySQL schema: players table with username PK and score | DatabaseConnection, schema.sql |
| Lazy loading: scoreboard only fetched on demand | ScoreApiClient (frontend), ScoreRepository |
| Structured logging on all backend operations | Logger |
| Generic error responses (no stack traces to client) | ErrorHandler |
| Rate limiting on score submission endpoint | rateLimiter middleware |
| Security headers on all responses | securityHeaders middleware |
| Pinned dependencies with lock file | package-lock.json |
