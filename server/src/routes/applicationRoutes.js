const express = require('express');
const router = express.Router();
const { getApplications, getApplicationById, updateApplicationStatus } = require('../controllers/applicationController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', getApplications);
router.get('/:id', getApplicationById);
router.put('/:id', updateApplicationStatus);

module.exports = router;
