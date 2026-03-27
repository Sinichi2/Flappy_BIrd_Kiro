# Flappy Kiro - Component Methods

## Frontend

### GameCanvas
| Method | Signature | Purpose |
|---|---|---|
| `init` | `init(): void` | Set up canvas, attach input listeners, load assets, show start screen |
| `startGame` | `startGame(username: string): void` | Reset state, begin game loop |
| `gameLoop` | `gameLoop(timestamp: number): void` | Single frame: update physics, walls, collision, score, render |
| `endGame` | `endGame(): void` | Stop loop, play game over sound, show game over screen, submit score |
| `render` | `render(): void` | Clear canvas, draw background, walls, Ghosty, score overlay |

### PhysicsEngine
| Method | Signature | Purpose |
|---|---|---|
| `reset` | `reset(): void` | Reset Ghosty to starting position and zero velocity |
| `flap` | `flap(): void` | Apply upward velocity impulse |
| `update` | `update(dt: number): void` | Apply gravity, update Y position |
| `getBounds` | `getBounds(): Rect` | Return Ghosty's current AABB `{x, y, w, h}` |

### WallManager
| Method | Signature | Purpose |
|---|---|---|
| `reset` | `reset(): void` | Clear all walls, reset spawn timer |
| `update` | `update(dt: number, speed: number): void` | Scroll walls, spawn new pairs, recycle off-screen walls |
| `getWalls` | `getWalls(): Wall[]` | Return array of active wall bounding boxes |
| `checkPassed` | `checkPassed(ghostyX: number): number` | Return count of walls passed this frame (for scoring) |

### DifficultyController
| Method | Signature | Purpose |
|---|---|---|
| `reset` | `reset(): void` | Reset speed to initial value |
| `update` | `update(score: number): void` | Recalculate speed based on current score |
| `getSpeed` | `getSpeed(): number` | Return current scroll speed (px/s) |

### CollisionDetector
| Method | Signature | Purpose |
|---|---|---|
| `check` | `check(ghosty: Rect, walls: Wall[], canvasHeight: number): boolean` | Return true if any collision detected |

### AssetLoader
| Method | Signature | Purpose |
|---|---|---|
| `load` | `load(): Promise<Assets>` | Load all assets, resolve with `{sprite, jumpSound, gameOverSound}` |

### AudioManager
| Method | Signature | Purpose |
|---|---|---|
| `playJump` | `playJump(): void` | Play jump.wav |
| `playGameOver` | `playGameOver(): void` | Play game_over.wav |

### ScoreboardUI
| Method | Signature | Purpose |
|---|---|---|
| `show` | `show(): void` | Trigger lazy fetch and render scoreboard |
| `hide` | `hide(): void` | Hide scoreboard element |
| `render` | `render(scores: ScoreEntry[]): void` | Populate DOM with ranked score list |

### ScreenManager
| Method | Signature | Purpose |
|---|---|---|
| `showStart` | `showStart(): void` | Display start screen, hide others |
| `showGame` | `showGame(): void` | Display game canvas, hide others |
| `showGameOver` | `showGameOver(score: number, highScore: number): void` | Display game over screen with scores |
| `getUsername` | `getUsername(): string` | Return entered username from input field |

---

## Backend

### ScoreController
| Method | Signature | Purpose |
|---|---|---|
| `submitScore` | `submitScore(req, res, next): Promise<void>` | Validate body `{username, score}`, call service, return 200/400/500 |
| `getScoreboard` | `getScoreboard(req, res, next): Promise<void>` | Call service, return ranked score array |

### ScoreService
| Method | Signature | Purpose |
|---|---|---|
| `upsertScore` | `upsertScore(username: string, score: number): Promise<void>` | Insert or update player's high score |
| `getScoreboard` | `getScoreboard(): Promise<ScoreEntry[]>` | Return all scores ordered ascending by score |

### ScoreRepository
| Method | Signature | Purpose |
|---|---|---|
| `upsert` | `upsert(username: string, score: number): Promise<void>` | Parameterised INSERT ... ON DUPLICATE KEY UPDATE |
| `findAllOrderedByScore` | `findAllOrderedByScore(): Promise<ScoreEntry[]>` | SELECT all rows ORDER BY score ASC |

### DatabaseConnection
| Method | Signature | Purpose |
|---|---|---|
| `getPool` | `getPool(): Pool` | Return shared MySQL2 connection pool |

### Logger
| Method | Signature | Purpose |
|---|---|---|
| `info` | `info(message: string, meta?: object): void` | Log informational message |
| `error` | `error(message: string, error?: Error): void` | Log error (no stack trace to client) |

### ErrorHandler
| Method | Signature | Purpose |
|---|---|---|
| `handle` | `handle(err, req, res, next): void` | Global Express error middleware — log and return generic 500 |
