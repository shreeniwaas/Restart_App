/**
 * Module 07: Security Hardening & Rate Limiter Demonstration
 * 
 * Run using: node curriculum/07-security-auth/security-hardening-demo.js
 */

const express = require('express');
const app = express();

// 1. Security Headers Middleware (Simulated Helmet)
app.use((req, res, next) => {
  res.removeHeader('X-Powered-By'); // Remove Express fingerprint
  res.setHeader('X-Frame-Options', 'DENY'); // Prevent clickjacking
  res.setHeader('X-Content-Type-Options', 'nosniff'); // Prevent MIME sniffing
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});

// 2. Simple In-Memory Sliding Window Rate Limiter
const requestTracker = new Map();
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 10000; // 10 seconds

function ipRateLimiter(req, res, next) {
  const ip = req.ip || '127.0.0.1';
  const now = Date.now();

  if (!requestTracker.has(ip)) {
    requestTracker.set(ip, []);
  }

  const timestamps = requestTracker.get(ip).filter(ts => now - ts < RATE_LIMIT_WINDOW_MS);
  
  if (timestamps.length >= RATE_LIMIT_MAX) {
    return res.status(429).json({
      success: false,
      error: 'Too Many Requests',
      message: `Rate limit exceeded. Maximum ${RATE_LIMIT_MAX} requests per ${RATE_LIMIT_WINDOW_MS / 1000}s.`
    });
  }

  timestamps.push(now);
  requestTracker.set(ip, timestamps);
  next();
}

app.use('/api/v1/secure', ipRateLimiter, (req, res) => {
  res.json({
    success: true,
    message: 'Access granted to secure resource',
    headersSet: {
      'x-frame-options': res.getHeader('X-Frame-Options'),
      'x-content-type-options': res.getHeader('X-Content-Type-Options')
    }
  });
});

const server = app.listen(3003, () => {
  console.log('🚀 Security Hardened Demo Server listening on http://localhost:3003');
  console.log('💡 Test Rate Limiter by requesting 4 times rapidly: http://localhost:3003/api/v1/secure');
  
  setTimeout(() => server.close(), 4000);
});
