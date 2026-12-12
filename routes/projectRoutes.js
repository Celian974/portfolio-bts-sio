const express = require('express');
const { addProject, deleteProject, modifyProject } = require('../controllers/projectControllers');
const router = express.Router();

router.post('/api/projects/add', addProject);
router.post('/api/projects/delete/:id', deleteProject);
router.post('/api/projects/modify/:id', modifyProject);

module.exports = router;