export class AudioManager {
  constructor(jumpSound, gameOverSound) {
    this._jump = jumpSound;
    this._gameOver = gameOverSound;
  }

  playJump() {
    this._play(this._jump);
  }

  playGameOver() {
    this._play(this._gameOver);
  }

  _play(audio) {
    try {
      audio.currentTime = 0;
      audio.play().catch(() => {}); // ignore autoplay policy errors
    } catch (_) {}
  }
}
