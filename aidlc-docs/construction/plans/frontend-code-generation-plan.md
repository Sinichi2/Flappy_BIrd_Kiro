# Code Generation Plan — Unit 1: Frontend

## Unit Context
- **Location**: `/aidlc-workshop/frontend/`
- **Tech**: Vanilla JS (ES Modules), HTML5 Canvas, CSS3
- **Dependencies**: Backend API at `http://localhost:3001`
- **Stories covered**: All FR-01 through FR-06 (game mechanics, screens, assets, scoreboard)

---

## Steps

- [ ] **Step 1 — Project Structure**
  - Create `frontend/index.html` — main HTML with all three screens, canvas, score overlay
  - Create `frontend/css/style.css` — layout and screen visibility styles
  - Create directory structure: `frontend/js/game/`, `frontend/js/ui/`, `frontend/js/assets/`, `frontend/js/api/`

- [ ] **Step 2 — Asset Loader & Audio Manager**
  - Create `frontend/js/assets/AssetLoader.js` — loads ghosty.png, jump.wav, game_over.wav via Promise.all
  - Create `frontend/js/assets/AudioManager.js` — playJump(), playGameOver()

- [ ] **Step 3 — Physics Engine**
  - Create `frontend/js/game/PhysicsEngine.js`
  - Constants: `GRAVITY=3750`, `FLAP_STRENGTH=600`, `MAX_FALL_SPEED=900`
  - Methods: reset(), flap(), update(dt), getBounds()

- [ ] **Step 4 — Difficulty Controller**
  - Create `frontend/js/game/DifficultyController.js`
  - Constants: `BASE_SPEED=200`, `SPEED_INCREMENT=20`, `SCORE_MILESTONE=5`, `MAX_SPEED=500`
  - Methods: reset(), update(score), getSpeed()

- [ ] **Step 5 — Wall Manager**
  - Create `frontend/js/game/WallManager.js`
  - Wall pool, random gap Y, spawn every 300px, scroll + recycle, checkPassed()

- [ ] **Step 6 — Collision Detector**
  - Create `frontend/js/game/CollisionDetector.js`
  - Pure AABB check: check(ghostyRect, walls, canvasHeight)

- [ ] **Step 7 — Score API Client**
  - Create `frontend/js/api/ScoreApiClient.js`
  - submitScore(username, score) → POST /scores
  - fetchScoreboard() → GET /scores
  - Fetch error boundary: returns `{ ok, data, error }` — never throws

- [ ] **Step 8 — Scoreboard UI**
  - Create `frontend/js/ui/ScoreboardUI.js`
  - show() triggers lazy fetch, renders ascending ranked list into DOM
  - hide(), render(scores), loading + error states

- [ ] **Step 9 — Screen Manager**
  - Create `frontend/js/ui/ScreenManager.js`
  - showStart(), showGame(), showGameOver(score, highScore)
  - getUsername() — reads and validates input (non-empty, max 32 chars)
  - Input validation: disable Start button if username invalid

- [ ] **Step 10 — Game Canvas**
  - Create `frontend/js/game/GameCanvas.js`
  - Owns canvas element, game loop (requestAnimationFrame + dt cap 50ms)
  - startGame(username), endGame(), gameLoop(timestamp), render()
  - Spacebar input guard (only fires when status === 'PLAYING')
  - Score overlay drawn on canvas each frame

- [ ] **Step 11 — Game Service (entry point)**
  - Create `frontend/js/main.js`
  - Bootstraps: AssetLoader → wires all components → attaches Start/Restart button handlers
  - Calls ScoreApiClient.submitScore on game end
  - Passes highScore to ScreenManager.showGameOver

- [ ] **Step 12 — Code Summary**
  - Create `aidlc-docs/construction/frontend/code/code-summary.md`
  - List all created files with one-line descriptions

---

## Story Traceability

| Story/Requirement | Steps |
|---|---|
| FR-01: Game mechanics (gravity, flap, walls, score, collision) | 3, 4, 5, 6, 10 |
| FR-02: Start screen + username prompt | 9, 11 |
| FR-03: Scoreboard (lazy load, ascending) | 7, 8 |
| FR-04: Game Over screen (score, high score, restart) | 9, 11 |
| FR-05: Difficulty progression | 4, 10 |
| FR-06: Assets (sprite, sounds) | 2 |
