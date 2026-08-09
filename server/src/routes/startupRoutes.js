const express = require('express');
const router = express.Router();
const { createOrUpdateStartup, getStartups, getStartupById } = require('../controllers/startupController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(getStartups)
  .post(protect, createOrUpdateStartup);

router.route('/:id')
  .get(getStartupById)
  .put(protect, createOrUpdateStartup);

module.exports = router;
