const express = require('express');
const router = express.Router();
const { getInvestors, getInvestorById } = require('../controllers/investorController');

router.get('/', getInvestors);
router.get('/:id', getInvestorById);

module.exports = router;
