# Flappy Kiro - Component Dependencies

## Frontend Dependency Matrix

| Component | Depends On |
|---|---|
| GameService | AssetLoader, ScreenManager, ScoreboardUI, GameCanvas, ScoreApiClient |
| GameCanvas | PhysicsEngine, WallManager, DifficultyController, CollisionDetector, AudioManager |
| WallManager | DifficultyController |
| CollisionDetector | (none — pure function, receives data) |
| ScoreboardUI | ScoreApiClient |
| ScreenManager | ScoreboardUI |
| ScoreApiClient | (none — HTTP only) |
| AssetLoader | (none — browser fetch/Audio API) |
| AudioManager | AssetLoader (receives loaded audio) |
| PhysicsEngine | (none) |
| DifficultyController | (none) |

## Backend Dependency Matrix

| Component | Depends On |
|---|---|
| Express App | ScoreRouter, ErrorHandler, Logger |
| ScoreRouter | ScoreController |
| ScoreController | ScoreService, Logger |
| ScoreService | ScoreRepository |
| ScoreRepository | DatabaseConnection |
| ErrorHandler | Logger |
| Logger | (none) |
| DatabaseConnection | (none — mysql2 pool) |

## Cross-Unit Communication

```
Browser (Frontend)
    |
    |  POST /scores  { username, score }
    |  GET  /scores
    v
Backend API (Node.js / Express)  :3001
    |
    |  SQL (parameterised queries)
    v
MySQL Database  :3306  (flappy_kiro db)
```

## Data Flow: Game Session

```
User enters username
    --> ScreenManager.getUsername()
    --> GameService.startGame(username)
    --> GameCanvas.startGame(username)
        --> PhysicsEngine.reset()
        --> WallManager.reset()
        --> DifficultyController.reset()
        --> [game loop runs]
            --> PhysicsEngine.update(dt)
            --> WallManager.update(dt, speed)
            --> CollisionDetector.check(...)
                --> if collision: GameCanvas.endGame()
                    --> AudioManager.playGameOver()
                    --> ScoreApiClient.submitScore(username, score)
                    --> ScreenManager.showGameOver(score, highScore)
            --> DifficultyController.update(score)
            --> GameCanvas.render()
```

## Data Flow: Scoreboard (Lazy Load)

```
User views start screen
    --> ScreenManager.showStart()
    --> ScoreboardUI.show()   [triggered on demand, not on page load]
        --> ScoreApiClient.fetchScoreboard()
            --> GET /scores
            --> ScoreController.getScoreboard()
            --> ScoreService.getScoreboard()
            --> ScoreRepository.findAllOrderedByScore()
            --> MySQL: SELECT username, score ORDER BY score ASC
        --> ScoreboardUI.render(scores)
```
