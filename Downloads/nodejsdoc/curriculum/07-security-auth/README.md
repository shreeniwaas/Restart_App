# Module 07: Security Hardening & OWASP Production Standards

Building production Express APIs requires protecting your application against OWASP Top 10 vulnerabilities (Injection, Broken Authentication, Sensitive Data Exposure, Cross-Site Scripting, Rate Limiting).

---

## 🛡️ OWASP Node.js & Express Security Checklist

### 1. HTTP Security Headers with `helmet`
Default HTTP responses reveal engine headers (`X-Powered-By: Express`). **Helmet** sets 15+ secure HTTP response headers:
- `Content-Security-Policy`: Restricts allowed scripts/images/styles sources.
- `Strict-Transport-Security` (HSTS): Forces HTTPS connections.
- `X-Frame-Options: DENY`: Prevents Clickjacking attacks.
- `X-Content-Type-Options: nosniff`: Prevents MIME-type sniffing.

```javascript
const helmet = require('helmet');
app.use(helmet()); // Enable production HTTP security headers
```

---

## 🔐 Dual Token Authentication Architecture (JWT Access + Refresh Cookie)

Never store long-lived JWT access tokens in LocalStorage (vulnerable to XSS)!

```
 Client                          Express API                        Redis Store
   │                                  │                                  │
   ├─ POST /api/v1/auth/login ───────>│ Verify Argon2 Password Hash      │
   │                                  ├─ Generate Short Access JWT ─────>│
   │                                  ├─ Generate Long Refresh Token ───>│ Store Session
   │<─ Return JSON Access JWT ────────┤                                  │
   │   + Set-Cookie: refreshToken     │                                  │
   │     (HTTPOnly, Secure, SameSite) │                                  │
```

---

## ⏱️ Rate Limiting & Distributed Brute-Force Prevention

Protect endpoints (especially `/login` and `/reset-password`) with Sliding Window rate limiters:

```javascript
const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 login attempts per window
  message: { success: false, error: 'Too many login attempts. Try again in 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/v1/auth/login', authLimiter);
```

---

## 🧪 Try It Yourself
Run the Express security hardening server:
```bash
node curriculum/07-security-auth/security-hardening-demo.js
```
