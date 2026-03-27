// In-memory store: { [username]: score }
const store = {};

async function upsert(username, score) {
  if (store[username] === undefined || score > store[username]) {
    store[username] = score;
  }
}

async function findAllOrderedByScore() {
  return Object.entries(store)
    .map(([username, score]) => ({ username, score }))
    .sort((a, b) => a.score - b.score);
}

module.exports = { upsert, findAllOrderedByScore };
