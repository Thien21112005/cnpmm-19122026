const express = require('express');
const { getCenterInfo } = require('../controllers/center.controller');

const router = express.Router();

router.get('/', getCenterInfo);

module.exports = router;
