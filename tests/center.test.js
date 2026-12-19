const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');

describe('GET /api/center', () => {
  it('returns 200 with training center name, address, phone, and email', async () => {
    const res = await request(app).get('/api/center');

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(typeof res.body.data.name, 'string');
    assert.equal(typeof res.body.data.address, 'string');
    assert.equal(typeof res.body.data.phone, 'string');
    assert.equal(typeof res.body.data.email, 'string');
    assert.ok(res.body.data.name.length > 0);
    assert.ok(res.body.data.address.length > 0);
    assert.ok(res.body.data.phone.length > 0);
    assert.match(res.body.data.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });
});
