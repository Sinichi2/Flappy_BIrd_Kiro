const repo = require('../repositories/scoreRepository');

async function upsertScore(username, score) {
  await repo.upsert(username, score);
}

async function getScoreboard() {
  return repo.findAllOrderedByScore();
}

module.exports = { upsertScore, getScoreboard };
