const request = require('supertest');
const app = require('../src/app');

describe('KT3 App routes', () => {
  it('GET / returns "KT3 App"', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(500);
    expect(res.text).toBe('KT3 App');
  });

  it('GET /health returns { status: "ok" }', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(500);
    expect(res.body).toEqual({ status: 'ok' });
  });
});
