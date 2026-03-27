const BASE_SPEED = 200;
const SPEED_INCREMENT = 20;
const SCORE_MILESTONE = 5;
const MAX_SPEED = 500;

export class DifficultyController {
  reset() {
    this._speed = BASE_SPEED;
  }

  update(score) {
    this._speed = Math.min(
      BASE_SPEED + Math.floor(score / SCORE_MILESTONE) * SPEED_INCREMENT,
      MAX_SPEED
    );
  }

  getSpeed() {
    return this._speed;
  }
}
