require('dotenv').config();
require('express-async-errors');

const express         = require('express');
const cors            = require('cors');
const logger          = require('./src/utils/logger');
const securityHeaders = require('./src/middleware/securityHeaders');
const errorHandler    = require('./src/middleware/errorHandler');
const scoreRoutes     = require('./src/routes/scoreRoutes');

const app  = express();
const PORT = parseInt(process.env.PORT || '3001');

const ALLOWED_ORIGINS = ['http://localhost:8080', 'null'];

app.use(securityHeaders);
app.use(express.json({ limit: '1kb' }));
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || ALLOWED_ORIGINS.includes(origin)) return cb(null, true);
    cb(new Error('CORS: origin not allowed'));
  },
  methods: ['GET', 'POST'],
}));

app.use(scoreRoutes);
app.use(errorHandler);

app.listen(PORT, () => logger.info(`Flappy Kiro API listening on port ${PORT}`));
