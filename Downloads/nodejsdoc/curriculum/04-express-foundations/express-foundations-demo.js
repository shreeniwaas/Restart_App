/**
 * Module 04: Express Foundations Demonstration Server
 * 
 * Uses Express native APIs to build a robust API structure with sub-routers and query parsing.
 * Run using: node curriculum/04-express-foundations/express-foundations-demo.js
 */

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

// 1. Security Payload Size Limiter Middleware
app.use(express.json({ limit: '10kb' }));

// 2. Custom Request Logger Middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next(); // Pass control to next layer
});

// 3. User Router Sub-module
const userRouter = express.Router();

userRouter.get('/', (req, res) => {
  const { role, limit = 10 } = req.query; // Query Params
  res.json({
    success: true,
    message: 'User list retrieved',
    filters: { role: role || 'all', limit: Number(limit) },
    users: [
      { id: 1, name: 'Alice Developer', role: 'admin' },
      { id: 2, name: 'Bob Engineer', role: 'user' }
    ]
  });
});

userRouter.get('/:id', (req, res) => {
  const { id } = req.params; // Path Param
  if (id === '999') {
    return res.status(404).json({ success: false, error: 'User not found' });
  }
  return res.json({ success: true, user: { id: Number(id), name: 'Alice Developer' } });
});

// Mount sub-router under /api/v1/users
app.use('/api/v1/users', userRouter);

// Root health check
app.get('/health', (req, res) => {
  res.json({ status: 'UP', timestamp: new Date().toISOString() });
});

// Start Express HTTP Server
const server = app.listen(PORT, () => {
  console.log(`🚀 Express Foundations Demo Server running on http://localhost:${PORT}`);
  console.log(`💡 Try fetching: http://localhost:${PORT}/api/v1/users?role=admin`);
  
  // Close after 3 seconds for demo CLI runs
  setTimeout(() => {
    server.close(() => console.log('👋 Demo server closed cleanly.'));
  }, 3000);
});
