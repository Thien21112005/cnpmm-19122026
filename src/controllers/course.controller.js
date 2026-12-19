const courses = require('../data/courses.data');

function parseStatusFilter(rawStatus) {
  if (rawStatus === undefined) {
    return { valid: true, value: undefined };
  }

  if (typeof rawStatus !== 'string') {
    return { valid: false };
  }

  const normalized = rawStatus.trim().toLowerCase();
  if (normalized === 'true') {
    return { valid: true, value: true };
  }
  if (normalized === 'false') {
    return { valid: true, value: false };
  }

  return { valid: false };
}

function getCourses(req, res) {
  const parsed = parseStatusFilter(req.query.status);
  if (!parsed.valid) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_STATUS_FILTER',
        message: 'Query parameter "status" must be "true" or "false"',
      },
    });
  }

  const result =
    parsed.value === undefined
      ? courses
      : courses.filter((course) => course.status === parsed.value);

  return res.status(200).json({
    success: true,
    total: result.length,
    data: result,
  });
}

function searchCourses(req, res) {
  const rawName = req.query.name;
  const keyword = typeof rawName === 'string' ? rawName.trim() : '';

  if (!keyword) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_SEARCH_QUERY',
        message: 'Query parameter "name" is required and must not be empty',
      },
    });
  }

  const normalizedKeyword = keyword.toLowerCase();
  const matches = courses.filter((course) =>
    course.courseName.toLowerCase().includes(normalizedKeyword)
  );

  return res.status(200).json({
    success: true,
    query: keyword,
    total: matches.length,
    data: matches,
  });
}

function getCourseById(req, res) {
  const rawId = req.params.id;
  if (!/^[1-9]\d*$/.test(rawId)) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_COURSE_ID',
        message: 'Course id must be a positive integer',
      },
    });
  }

  const courseId = Number(rawId);
  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return res.status(404).json({
      success: false,
      error: {
        code: 'COURSE_NOT_FOUND',
        message: `Course with id ${courseId} not found`,
      },
    });
  }

  return res.status(200).json({
    success: true,
    data: course,
  });
}

module.exports = {
  getCourses,
  searchCourses,
  getCourseById,
};
