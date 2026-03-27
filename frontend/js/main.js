import { loadAssets }    from './assets/AssetLoader.js';
import { AudioManager }  from './assets/AudioManager.js';
import { GameCanvas }    from './game/GameCanvas.js';
import { ScreenManager } from './ui/ScreenManager.js';
import { submitScore }   from './api/ScoreApiClient.js';

// Prevent spacebar from scrolling the page
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    e.preventDefault();
  }
});

const startBtn   = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

let screens, game, highScore = 0;

async function init() {
  let assets;
  try {
    assets = await loadAssets();
  } catch (err) {
    document.body.innerHTML = `<p style="color:#e94560;text-align:center;margin-top:40vh">
      Failed to load game assets. Please refresh.</p>`;
    return;
  }

  const audio = new AudioManager(assets.jumpSound, assets.gameOverSound);
  const canvas = document.getElementById('game-canvas');

  screens = new ScreenManager();
  game    = new GameCanvas(canvas, audio, assets.sprite);

  startBtn.addEventListener('click', startGame);
  restartBtn.addEventListener('click', () => screens.showStart());

  screens.showStart();
}

function startGame() {
  const username = screens.getUsername();
  if (!username) return;
  screens.showGame();
  game.startGame(username, async (score) => {
    // Update local high score
    if (score > highScore) highScore = score;
    screens.showGameOver(score, highScore);
    // Submit score (non-blocking)
    const result = await submitScore(username, score);
    if (!result.ok) console.error('Score submission failed:', result.error);
  });
}

init();
