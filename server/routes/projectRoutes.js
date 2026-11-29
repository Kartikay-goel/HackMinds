const express = require('express');
const router = express.Router();
const { generateProject, getProjectsHistory, deleteProject } = require('../controllers/projectController');
const protectRoute = require('../middleware/protectRoute');

router.post('/generate-project',protectRoute, generateProject);
router.get('/projects',protectRoute, getProjectsHistory);
router.delete('/projects/:id',protectRoute, deleteProject);                               // NEW DELETE ROUTE

module.exports = router;