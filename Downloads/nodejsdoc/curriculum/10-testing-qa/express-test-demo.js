/**
 * Module 10: Express Testability & Assertions Demo
 * 
 * Run using: node curriculum/10-testing-qa/express-test-demo.js
 */

const assert = require('assert');
const express = require('express');

// Exportable App factory for testing without listening on port
function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/api/v1/ping', (req, res) => {
    res.status(200).json({ message: 'pong', timestamp: Date.now() });
  });

  return app;
}

// Minimal Test Runner
async function runTests() {
  console.log('🧪 Running Express Route Test Suite...\n');

  const app = createApp();

  // Test 1: Validate Ping Handler Output directly
  console.log('  Testing GET /api/v1/ping route handler...');
  const req = {};
  const res = {
    statusCode: null,
    body: null,
    status(code) { this.statusCode = code; return this; },
    json(data) { this.body = data; return this; }
  };

  // Trigger route handler directly
  const route = app._router.stack.find(s => s.route && s.route.path === '/api/v1/ping');
  route.route.stack[0].handle(req, res);

  // Assertions
  assert.strictEqual(res.statusCode, 200, 'Status code should be 200');
  assert.strictEqual(res.body.message, 'pong', 'Body message should be "pong"');
  assert.ok(typeof res.body.timestamp === 'number', 'Timestamp should be numeric');

  console.log('✅ All unit test assertions PASSED successfully!');
}

runTests();
