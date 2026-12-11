const express = require('express');
const { addProject, deleteProject } = require('../controllers/projectControllers');
const router = express.Router();

router.post('/api/projects/add', addProject);
router.post('/api/projects/delete/:id', deleteProject);

module.exports = router;