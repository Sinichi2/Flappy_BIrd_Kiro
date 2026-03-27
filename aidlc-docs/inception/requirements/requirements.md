# Flappy Kiro - Requirements Document

## Intent Analysis Summary

- **User Request**: Build a Flappy Bird-style arcade game called Flappy Kiro with a ghost character (Ghosty), competitive scoreboard, and MySQL-backed persistence.
- **Request Type**: New Project (Greenfield)
- **Scope Estimate**: Multiple Components (game engine, backend API, database, frontend UI)
- **Complexity Estimate**: Moderate — browser-based game with a local backend service and relational database

---

## Functional Requirements

### FR-01: Game Core Mechanics
- Ghosty moves persistently to the right at a constant initial speed.
- Ghosty descends automatically due to gravity.
- Pressing the spacebar causes Ghosty to ascend (flap).
- Walls (pipe pairs) scroll from right to left with equally sized gaps placed at random heights.
- Each successful pass through a wall pair awards the player 1 point.
- Collision with any wall or the ground ends the game.

### FR-02: Start Screen
- On launch, display a start screen showing the game title ("Flappy Kiro") and a Start button.
- Before the Start button becomes active (or as part of the start flow), prompt the player to enter a username.
- Username is required before gameplay begins.

### FR-03: Scoreboard
- Display a scoreboard on the start screen showing all registered players and their highest scores.
- Scores are ranked in ascending order (lowest score at the top, highest score at the bottom).
- Scoreboard data is loaded lazily from the MySQL database (loaded on demand, not on initial page load).

### FR-04: Game Over Screen
- On collision, display a "Game Over" screen.
- Show the player's current score and their personal high score.
- Provide a Restart button to return to the start screen.
- Save the player's score to the database if it is their new personal best.

### FR-05: Difficulty Progression
- Wall scroll speed gradually increases as the player's score increases.
- Gap height remains constant; only speed changes.

### FR-06: Assets
- Use the provided ghosty.png sprite for the Ghosty character.
- Play jump.wav on each spacebar flap.
- Play game_over.wav on collision/game over.

### FR-07: Scoreboard Persistence (MySQL)
- A locally hosted MySQL database stores player usernames and their highest scores.
- The backend exposes a REST API for:
  - Submitting/updating a player's score.
  - Fetching the scoreboard (all players, ordered ascending by score).
- Lazy loading: the scoreboard is only fetched from the database when the user explicitly views it (not on initial page load).

---

## Non-Functional Requirements

### NFR-01: Platform
- The game runs in a modern web browser using HTML5 Canvas and JavaScript.
- No browser plugins required.

### NFR-02: Backend
- A lightweight local backend server (Node.js or Python) serves the REST API.
- MySQL is used as the relational database, hosted locally.

### NFR-03: Performance
- Game loop must run at a stable 60 FPS on modern hardware.
- Scoreboard lazy load response time should be under 500ms on localhost.

### NFR-04: Security (Security Baseline ENABLED)
- All SECURITY rules from the security baseline extension are enforced as blocking constraints.
- Key applicable rules:
  - **SECURITY-03**: Structured application-level logging on the backend.
  - **SECURITY-04**: HTTP security headers on all HTML-serving endpoints.
  - **SECURITY-05**: Input validation on all API parameters (username, score).
  - **SECURITY-09**: No default credentials; generic error messages to users.
  - **SECURITY-10**: Dependency pinning and lock files committed to version control.
  - **SECURITY-15**: Global error handler on backend; fail-closed on errors.
- Rules marked N/A for this project:
  - **SECURITY-01**: No cloud storage or remote data stores (local MySQL only — encryption at rest N/A for local dev, TLS in transit N/A for localhost).
  - **SECURITY-02**: No load balancer, API gateway, or CDN (local server only).
  - **SECURITY-06**: No IAM/cloud policies (local project).
  - **SECURITY-07**: No cloud network configuration (local project).
  - **SECURITY-08**: No user authentication system beyond username entry (no sessions/tokens).
  - **SECURITY-11**: Rate limiting recommended on score submission endpoint.
  - **SECURITY-12**: No password-based authentication.
  - **SECURITY-13**: No CI/CD pipeline or external CDN resources.
  - **SECURITY-14**: No cloud alerting infrastructure (local project).

### NFR-05: Usability
- The game must be playable with a single key (spacebar).
- UI must clearly display the current score during gameplay.
- Scoreboard must be readable and clearly ranked.

### NFR-06: Maintainability
- Code is modular: game logic, rendering, API client, and backend are separated into distinct modules/files.

---

## User Scenarios

### Scenario 1: New Player First Visit
1. Player opens the game in a browser.
2. Start screen displays with title, Start button, and scoreboard (loaded lazily on view).
3. Player enters their username and clicks Start.
4. Gameplay begins.
5. Player collides with a wall.
6. Game Over screen shows score (e.g., 3) and personal high score (3, first game).
7. Score is saved to MySQL.
8. Player clicks Restart and returns to start screen.

### Scenario 2: Returning Player
1. Player opens the game, enters their existing username.
2. Scoreboard shows their previous high score.
3. Player plays and achieves a higher score.
4. Game Over screen shows new score and updated high score.
5. Database is updated with the new high score.

### Scenario 3: Competitive Scoreboard View
1. Player views the scoreboard before starting.
2. Scoreboard loads lazily, showing all players ranked lowest to highest.
3. Player sees where they rank relative to others.

---

## Constraints & Assumptions
- The game is for local/development use only (not deployed to a public server).
- MySQL must be installed and running locally before the backend starts.
- The backend and frontend are served from localhost.
- Username uniqueness is enforced at the database level; if a username already exists, the score is updated (upsert).
- No password or account management — username alone identifies a player.
