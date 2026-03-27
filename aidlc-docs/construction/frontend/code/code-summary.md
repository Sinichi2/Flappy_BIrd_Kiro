# Frontend Code Summary

## Created Files

| File | Description |
|---|---|
| `frontend/index.html` | Main HTML — start screen, game canvas, game over screen |
| `frontend/css/style.css` | All UI styles; `.hidden` class controls screen visibility |
| `frontend/js/main.js` | Entry point — bootstraps assets, wires components, handles Start/Restart |
| `frontend/js/assets/AssetLoader.js` | Loads ghosty.png, jump.wav, game_over.wav via Promise.all |
| `frontend/js/assets/AudioManager.js` | playJump() and playGameOver() wrappers |
| `frontend/js/game/PhysicsEngine.js` | Gravity (3750 px/s²), flap impulse, terminal velocity, getBounds() |
| `frontend/js/game/DifficultyController.js` | Speed progression: 200→500 px/s, +20 every 5 points |
| `frontend/js/game/WallManager.js` | Wall pool, random gap Y, 300px spawn interval, scroll + recycle |
| `frontend/js/game/CollisionDetector.js` | Pure AABB collision check (walls + ground + ceiling) |
| `frontend/js/game/GameCanvas.js` | Game loop (rAF + dt cap), render, spacebar input guard |
| `frontend/js/ui/ScreenManager.js` | Screen switching, username validation (regex + length) |
| `frontend/js/ui/ScoreboardUI.js` | Lazy-loaded scoreboard, ascending render, loading/error states |
| `frontend/js/api/ScoreApiClient.js` | fetch wrapper with error boundary; submitScore, fetchScoreboard |
