import { fetchScoreboard } from '../api/ScoreApiClient.js';

export class ScoreboardUI {
  constructor() {
    this._content = document.getElementById('scoreboard-content');
  }

  async show() {
    this._content.textContent = 'Loading...';
    const result = await fetchScoreboard();
    if (!result.ok) {
      this._content.innerHTML = '<p class="scoreboard-error">Could not load scores.</p>';
      return;
    }
    this._render(result.data);
  }

  _render(scores) {
    if (!scores.length) {
      this._content.innerHTML = '<p class="scoreboard-error">No scores yet. Be the first!</p>';
      return;
    }
    const ol = document.createElement('ol');
    for (const { username, score } of scores) {
      const li = document.createElement('li');
      li.innerHTML = `<span>${username}</span><span>${score}</span>`;
      ol.appendChild(li);
    }
    this._content.innerHTML = '';
    this._content.appendChild(ol);
  }
}
