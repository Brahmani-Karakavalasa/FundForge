const express = require('express');
const router = express.Router();
const {
  evaluateStartup,
  getEvaluationReport,
  getRoadmap,
  updateTaskStatus,
  startSimulation,
  submitAnswer,
  getDueDiligence,
  getSchemes
} = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

router.post('/evaluate/:startupId', protect, evaluateStartup);
router.get('/evaluation/:startupId', getEvaluationReport);
router.get('/roadmap/:startupId', getRoadmap);
router.put('/roadmap/:startupId/task', protect, updateTaskStatus);

// Simulation Engine
router.post('/simulation/:startupId/start', protect, startSimulation);
router.post('/simulation/:startupId/answer', protect, submitAnswer);

// Due Diligence Engine
router.get('/due-diligence/:applicationId', protect, getDueDiligence);

// Government Schemes Engine
router.get('/schemes/:startupId', protect, getSchemes);

module.exports = router;
