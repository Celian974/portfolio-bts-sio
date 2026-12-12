const express = require('express');
const {checkAuth, redirectIfAuthenticated} = require('../middlewares/auth');
const {preventCache} = require('../middlewares/cache');
const {renderDashboard, renderAddProject, renderModifyProject, renderLogin, renderProjects, renderSkills} = require('../controllers/renderControllers');
const router = express.Router();

router.get('/admin/dashboard', checkAuth, preventCache, renderDashboard);
router.get('/admin/dashboard/add-project', checkAuth, preventCache, renderAddProject)
router.get('/admin/dashboard/modify-project/:id', checkAuth, preventCache, renderModifyProject);
router.get('/login', redirectIfAuthenticated, renderLogin);
router.get('/projets', renderProjects);
router.get('/competences', renderSkills);

module.exports = router;