const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');

describe('GET /api/courses', () => {
  it('returns 200 with all courses and all required fields', async () => {
    const res = await request(app).get('/api/courses');

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(Array.isArray(res.body.data));
    assert.ok(res.body.data.length >= 6);
    assert.equal(res.body.total, res.body.data.length);

    for (const course of res.body.data) {
      assert.equal(typeof course.id, 'number');
      assert.equal(typeof course.courseName, 'string');
      assert.equal(typeof course.duration, 'number');
      assert.equal(typeof course.tuition, 'number');
      assert.equal(typeof course.description, 'string');
      assert.equal(typeof course.status, 'boolean');
    }
  });

  it('filters only open courses when ?status=true is provided', async () => {
    const res = await request(app).get('/api/courses?status=true');

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(res.body.data.length > 0);
    assert.equal(res.body.total, res.body.data.length);
    assert.ok(res.body.data.every((course) => course.status === true));
  });

  it('filters only closed courses when ?status=false is provided', async () => {
    const res = await request(app).get('/api/courses?status=false');

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(res.body.data.length > 0);
    assert.equal(res.body.total, res.body.data.length);
    assert.ok(res.body.data.every((course) => course.status === false));
  });

  it('returns 400 when status query parameter is invalid', async () => {
    const res = await request(app).get('/api/courses?status=invalid');

    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
    assert.equal(res.body.error.code, 'INVALID_STATUS_FILTER');
  });
});

describe('GET /api/courses/search', () => {
  it('returns matching courses case-insensitively by name', async () => {
    const res = await request(app).get('/api/courses/search?name=react');

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.query, 'react');
    assert.ok(res.body.data.length >= 2);
    assert.equal(res.body.total, res.body.data.length);
    assert.ok(
      res.body.data.every((course) =>
        course.courseName.toLowerCase().includes('react')
      )
    );
  });

  it('returns empty array when no course matches the search term', async () => {
    const res = await request(app).get('/api/courses/search?name=COBOL999');

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.total, 0);
    assert.deepEqual(res.body.data, []);
  });

  it('returns 400 when name query parameter is missing or blank', async () => {
    const res = await request(app).get('/api/courses/search?name=   ');

    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
    assert.equal(res.body.error.code, 'INVALID_SEARCH_QUERY');
  });

  it('returns 400 when search query exceeds 100 characters', async () => {
    const longQuery = 'a'.repeat(101);
    const res = await request(app).get(`/api/courses/search?name=${longQuery}`);

    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
    assert.equal(res.body.error.code, 'INVALID_SEARCH_QUERY');
  });
});

describe('GET /api/courses/:id', () => {
  it('returns 200 with course details when course exists', async () => {
    const res = await request(app).get('/api/courses/1');

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.id, 1);
    assert.equal(typeof res.body.data.courseName, 'string');
    assert.equal(typeof res.body.data.duration, 'number');
    assert.equal(typeof res.body.data.tuition, 'number');
    assert.equal(typeof res.body.data.description, 'string');
    assert.equal(typeof res.body.data.status, 'boolean');
  });

  it('returns 404 with structured error when course does not exist', async () => {
    const res = await request(app).get('/api/courses/999');

    assert.equal(res.status, 404);
    assert.equal(res.body.success, false);
    assert.equal(res.body.error.code, 'COURSE_NOT_FOUND');
  });

  it('returns 400 when id is not a positive integer', async () => {
    const res = await request(app).get('/api/courses/abc');

    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
    assert.equal(res.body.error.code, 'INVALID_COURSE_ID');
  });

  it('returns 400 when id exceeds Number.MAX_SAFE_INTEGER', async () => {
    const res = await request(app).get('/api/courses/999999999999999999999');

    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
    assert.equal(res.body.error.code, 'INVALID_COURSE_ID');
  });
});

describe('Security headers & unknown routes', () => {
  it('sets helmet security headers and omits x-powered-by', async () => {
    const res = await request(app).get('/health');

    assert.equal(res.headers['x-powered-by'], undefined);
    assert.equal(res.headers['x-content-type-options'], 'nosniff');
  });

  it('returns 404 with structured JSON for unknown routes', async () => {
    const res = await request(app).get('/api/unknown');

    assert.equal(res.status, 404);
    assert.equal(res.body.success, false);
    assert.equal(res.body.error.code, 'ROUTE_NOT_FOUND');
  });
});
