const { Router } = require('express');
const { body }   = require('express-validator');
const rateLimiter  = require('../middleware/rateLimiter');
const controller   = require('../controllers/scoreController');

const router = Router();

const submitValidation = [
  body('username')
    .isString().withMessage('username must be a string')
    .trim()
    .notEmpty().withMessage('username is required')
    .isLength({ max: 32 }).withMessage('username max 32 characters')
    .matches(/^[a-zA-Z0-9_]+$/).withMessage('username: letters, numbers and _ only'),
  body('score')
    .isInt({ min: 0 }).withMessage('score must be a non-negative integer'),
];

router.post('/scores', rateLimiter, submitValidation, controller.submitScore);
router.get('/scores', controller.getScoreboard);

module.exports = router;
