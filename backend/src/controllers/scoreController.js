const { validationResult } = require('express-validator');
const service = require('../services/scoreService');

async function submitScore(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }
  const { username, score } = req.body;
  await service.upsertScore(username, score);
  res.sendStatus(200);
}

async function getScoreboard(req, res) {
  const scores = await service.getScoreboard();
  res.json(scores);
}

module.exports = { submitScore, getScoreboard };
