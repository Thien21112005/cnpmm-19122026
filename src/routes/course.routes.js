const express = require('express');
const { getCourses, searchCourses } = require('../controllers/course.controller');

const router = express.Router();

router.get('/', getCourses);
router.get('/search', searchCourses);

module.exports = router;
