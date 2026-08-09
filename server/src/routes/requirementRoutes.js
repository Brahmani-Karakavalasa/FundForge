const express = require('express');
const router = express.Router();
const { getRequirements, createRequirement } = require('../controllers/requirementController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(getRequirements)
  .post(protect, createRequirement);

module.exports = router;
