const express = require('express');
const {authLimiter} = require('../middlewares/auth');
const {login, logout} = require('../controllers/authControllers');
const router = express.Router();

router.post('/login', authLimiter, login);
router.post('/logout', logout);

module.exports = router;