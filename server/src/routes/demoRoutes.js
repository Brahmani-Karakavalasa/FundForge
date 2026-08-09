const express = require('express');
const router = express.Router();
const { loadDemoData } = require('../controllers/demoController');

router.post('/load', loadDemoData);

module.exports = router;
