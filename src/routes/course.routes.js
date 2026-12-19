const express = require('express');
const {
  getCourses,
  searchCourses,
  getCourseById,
} = require('../controllers/course.controller');

const router = express.Router();

router.get('/', getCourses);
router.get('/search', searchCourses);
router.get('/:id', getCourseById);

module.exports = router;
