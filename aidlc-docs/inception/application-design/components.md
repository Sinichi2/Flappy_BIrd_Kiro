# Flappy Kiro - Components

## Frontend Components

### GameCanvas
- **Purpose**: Main HTML5 Canvas rendering surface and game loop host
- **Responsibilities**:
  - Own the `requestAnimationFrame` game loop
  - Delegate rendering to sub-components each frame
  - Handle spacebar input and route to PhysicsEngine
  - Track and display current score overlay

### PhysicsEngine
- **Purpose**: Manages Ghosty's position and movement
- **Responsibilities**:
  - Apply gravity each frame (constant downward velocity delta)
  - Apply upward impulse on flap input
  - Expose Ghosty's current bounding box for collision checks

### WallManager
- **Purpose**: Manages the pool of wall pairs (pipes)
- **Responsibilities**:
  - Spawn wall pairs at random gap heights off the right edge
  - Scroll all walls left each frame at current speed
  - Recycle off-screen walls back into the pool
  - Expose wall bounding boxes for collision checks
  - Notify when Ghosty has passed a wall pair (score event)

### DifficultyController
- **Purpose**: Controls scroll speed progression
- **Responsibilities**:
  - Maintain current scroll speed
  - Increase speed incrementally as score milestones are reached
  - Provide current speed to WallManager and PhysicsEngine

### CollisionDetector
- **Purpose**: AABB collision detection between Ghosty and walls/ground
- **Responsibilities**:
  - Check Ghosty bounding box against each wall bounding box
  - Check Ghosty bounding box against ground boundary
  - Emit collision event when detected

### AssetLoader
- **Purpose**: Loads and caches game assets (sprite, audio)
- **Responsibilities**:
  - Load `ghosty.png`, `jump.wav`, `game_over.wav` on startup
  - Provide loaded assets to rendering and audio components
  - Signal when all assets are ready

### AudioManager
- **Purpose**: Plays sound effects
- **Responsibilities**:
  - Play jump sound on flap
  - Play game over sound on collision

### ScoreboardUI
- **Purpose**: Renders the scoreboard on the start screen
- **Responsibilities**:
  - Trigger lazy fetch of scoreboard data from backend API
  - Render player list ranked ascending by score
  - Show loading state while fetching

### ScreenManager
- **Purpose**: Controls which screen is visible (start, game, game over)
- **Responsibilities**:
  - Show/hide start screen, game canvas, game over screen
  - Pass username from start screen to game session
  - Trigger score submission on game over

---

## Backend Components

### ScoreRouter
- **Purpose**: Express router defining score-related HTTP endpoints
- **Responsibilities**:
  - Route `POST /scores` to ScoreController.submitScore
  - Route `GET /scores` to ScoreController.getScoreboard

### ScoreController
- **Purpose**: Request handler layer — validates input, calls service, returns response
- **Responsibilities**:
  - Validate and sanitise incoming request parameters
  - Delegate business logic to ScoreService
  - Return appropriate HTTP responses and error codes

### ScoreService
- **Purpose**: Business logic for score management
- **Responsibilities**:
  - Upsert player score (insert if new username, update if new score is higher)
  - Retrieve all scores ordered ascending by score value

### ScoreRepository
- **Purpose**: Data access layer — all MySQL interactions
- **Responsibilities**:
  - Execute parameterised SQL queries (upsert, select)
  - Manage database connection pool
  - Translate DB rows to domain objects

### DatabaseConnection
- **Purpose**: MySQL connection pool initialisation and lifecycle
- **Responsibilities**:
  - Create and export a shared connection pool on startup
  - Expose pool for use by ScoreRepository

### Logger
- **Purpose**: Structured logging (SECURITY-03)
- **Responsibilities**:
  - Provide a configured logger instance used across all backend modules
  - Include timestamp, log level, and message in every log entry
  - Never log sensitive data

### ErrorHandler
- **Purpose**: Global Express error handling middleware (SECURITY-15)
- **Responsibilities**:
  - Catch all unhandled errors from route handlers
  - Log error details server-side
  - Return generic error message to client (no stack traces)
