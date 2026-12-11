const express = require('express');
const { addProject } = require('../controllers/projectControllers');
const router = express.Router();

router.post('/api/projects/add', addProject);

module.exports = router;