/**
 * Module 05: Express Async Handler & Centralized Error Handler Demo
 * 
 * Run using: node curriculum/05-express-middleware/async-handler-demo.js
 */

const express = require('express');
const app = express();

// 1. Custom Domain ApiError Hierarchy
class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
  static badRequest(msg) { return new ApiError(400, msg); }
  static notFound(msg) { return new ApiError(404, msg); }
}

// 2. Production Higher-Order Async Wrapper
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// 3. Route throwing an async operational error safely caught by wrapper
app.get('/api/v1/orders/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  // Simulate DB Async Fetch failure
  await new Promise(resolve => setTimeout(resolve, 50));
  
  if (id === 'invalid') {
    throw ApiError.badRequest('Invalid Order UUID parameter format');
  }
  
  if (id === '404') {
    throw ApiError.notFound(`Order with ID ${id} does not exist`);
  }

  res.json({ success: true, orderId: id, status: 'SHIPPED' });
}));

// 4. Centralized 4-Arity Error Middleware (MUST have 4 params!)
app.use((err, req, res, next) => {
  console.error(`💥 [Central Error Logger] ${err.name}: ${err.message}`);
  
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    error: {
      code: statusCode,
      message: message,
      timestamp: new Date().toISOString()
    }
  });
});

const server = app.listen(3002, () => {
  console.log('🚀 Express Async Middleware Server listening on http://localhost:3002');
  console.log('💡 Trigger 400 error: http://localhost:3002/api/v1/orders/invalid');
  console.log('💡 Trigger 404 error: http://localhost:3002/api/v1/orders/404');
  
  setTimeout(() => server.close(), 3000);
});
