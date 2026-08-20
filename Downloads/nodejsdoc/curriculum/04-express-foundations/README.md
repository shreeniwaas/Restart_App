# Module 04: Express.js Architecture & Routing Foundations

Express.js is the unopinionated, fast, minimalist web framework for Node.js. Understanding how Express routes requests, parses headers, and encapsulates routing layers is essential for building scalable HTTP APIs.

---

## 🏛️ Express Internal Routing Architecture

When an incoming HTTP request hits an Express server:
1. `express()` creates an `app` object inheriting from `proto` (`EventEmitter`).
2. Express wraps Node's native `http.IncomingMessage` (`req`) and `http.ServerResponse` (`res`) with enhanced helper methods (`res.json()`, `res.status()`, `req.query`, `req.params`).
3. The `app._router` maintains a stack of **Layer** instances (middlewares and routes).

```
Incoming Request
      │
      ▼
┌──────────────┐
│  req / res   │ Express prototype enhancement
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ app._router  │ Layer 1: Body Parser Middleware
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ app._router  │ Layer 2: Express Router (/api/v1/users)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Route Match  │ Controller Handler Execution -> res.json()
└──────────────┘
```

---

## 🛠️ Modular Route Organization with `express.Router`

Never put all endpoints inside `server.js`! Split routes logically using `express.Router()`:

```javascript
// routes/user.routes.js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, data: [] });
});

router.get('/:id', (req, res) => {
  const { id } = req.params; // Route params
  res.json({ success: true, data: { userId: id } });
});

module.exports = router;
```

---

## 🛑 Common Express Pitfalls

1. **Not returning `res.json()`**: Calling `res.json(...)` does **not** stop function execution! Always `return res.json(...)` or execute return to avoid running downstream code or calling `res.json()` twice (`ERR_HTTP_HEADERS_SENT`).
2. **Missing payload size limits**: Using `express.json()` without limits exposes your server to Denial of Service (DoS) memory overload. Always set `{ limit: '10kb' }`!

```javascript
// ✅ Production Payload Guard
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
```

---

## 🧪 Try It Yourself
Run the Express foundations server:
```bash
node curriculum/04-express-foundations/express-foundations-demo.js
```
