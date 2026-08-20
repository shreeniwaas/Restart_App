import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../app.js';

describe('Express Production API Integration Tests', () => {
  const app = createApp();

  it('GET /health/live should return 200 UP', async () => {
    const response = await request(app).get('/health/live');
    
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('UP');
    expect(response.body.service).toBe('production-express-api');
  });

  it('GET /health/ready should return 200 READY', async () => {
    const response = await request(app).get('/health/ready');
    
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('READY');
    expect(response.body.checks.database).toBe('CONNECTED');
  });

  it('GET /api/v1/users should list all seed users', async () => {
    const response = await request(app).get('/api/v1/users');
    
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.count).toBeGreaterThanOrEqual(1);
    expect(response.body.data[0].email).toBe('lead.architect@production.com');
  });

  it('POST /api/v1/users should create a user when valid', async () => {
    const response = await request(app)
      .post('/api/v1/users')
      .send({
        email: 'john.doe@enterprise.com',
        name: 'John Doe',
        role: 'user'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.email).toBe('john.doe@enterprise.com');
  });

  it('POST /api/v1/users should fail with 400 when email is invalid', async () => {
    const response = await request(app)
      .post('/api/v1/users')
      .send({
        email: 'not-an-email',
        name: 'John Doe'
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error.message).toContain('Validation failed');
  });
});
