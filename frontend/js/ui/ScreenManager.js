import { ScoreboardUI } from './ScoreboardUI.js';

const USERNAME_RE = /^[a-zA-Z0-9_]{1,32}$/;

export class ScreenManager {
  constructor() {
    this._startScreen    = document.getElementById('start-screen');
    this._gameScreen     = document.getElementById('game-screen');
    this._gameOverScreen = document.getElementById('game-over-screen');
    this._usernameInput  = document.getElementById('username-input');
    this._usernameError  = document.getElementById('username-error');
    this._startBtn       = document.getElementById('start-btn');
    this._finalScore     = document.getElementById('final-score');
    this._highScore      = document.getElementById('high-score');
    this._scoreboard     = new ScoreboardUI();

    this._usernameInput.addEventListener('input', () => this._validateUsername());
  }

  _validateUsername() {
    const val = this._usernameInput.value;
    const valid = USERNAME_RE.test(val);
    this._startBtn.disabled = !valid;
    this._usernameError.textContent = valid || !val ? '' : 'Letters, numbers and _ only (max 32)';
  }

  showStart() {
    this._show(this._startScreen);
    this._hide(this._gameScreen);
    this._hide(this._gameOverScreen);
    this._validateUsername();
    this._scoreboard.show(); // lazy load
    this._usernameInput.focus();
  }

  showGame() {
    this._hide(this._startScreen);
    this._show(this._gameScreen);
    this._hide(this._gameOverScreen);
  }

  showGameOver(score, highScore) {
    this._hide(this._startScreen);
    this._hide(this._gameScreen);
    this._show(this._gameOverScreen);
    this._finalScore.textContent = `Score: ${score}`;
    this._highScore.textContent  = `Best: ${highScore}`;
  }

  getUsername() {
    return this._usernameInput.value.trim();
  }

  _show(el) { el.classList.remove('hidden'); }
  _hide(el) { el.classList.add('hidden'); }
}
