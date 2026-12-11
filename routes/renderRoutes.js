const express = require('express');
const {checkAuth} = require('../middlewares/auth');
const {preventCache} = require('../middlewares/cache');
const {renderDashboard, renderLogin} = require('../controllers/renderControllers');
const router = express.Router();

router.get('/admin/dashboard', checkAuth, preventCache, renderDashboard);
router.get('/login', renderLogin);

module.exports = router;