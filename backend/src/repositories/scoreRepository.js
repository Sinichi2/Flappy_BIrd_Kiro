const pool = require('../db/connection');

async function upsert(username, score) {
  await pool.execute(
    `INSERT INTO players (username, score) VALUES (?, ?)
     ON DUPLICATE KEY UPDATE score = IF(VALUES(score) > score, VALUES(score), score)`,
    [username, score]
  );
}

async function findAllOrderedByScore() {
  const [rows] = await pool.execute(
    'SELECT username, score FROM players ORDER BY score ASC'
  );
  return rows;
}

module.exports = { upsert, findAllOrderedByScore };
