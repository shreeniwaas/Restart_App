# Module 05: Express Middleware Mechanics & Centralized Error Handling

Middleware functions are the backbone of Express.js. They have access to `req`, `res`, and `next`. Understanding the **Middleware Execution Chain** and **Async Error Propagation** is what separates junior Node developers from senior engineers.

---

## 🔄 Middleware Signature & Control Flow

Express supports two types of middleware functions:

1. **Standard Middleware (3 arguments)**: `(req, res, next) => { ... }`
2. **Error-Handling Middleware (4 arguments)**: `(err, req, res, next) => { ... }`

```
  Request -> [ Middleware 1 ] -> next() -> [ Middleware 2 ] -> next() -> [ Controller ]
                                                                                │
  Rejection / throw err ────────────────────────────────────────────────────────┘
            │
            ▼
 [ Centralized Error Middleware (err, req, res, next) ] -> Standardized JSON Response
```

---

## ⚡ The Express Async Unhandled Rejection Bug

In standard Express v4, if an `async` route handler throws an error or rejects a Promise, **Express DOES NOT catch it automatically**! It results in an unhandled promise rejection and can hang the HTTP request indefinitely.

### ❌ The Broken Async Handler
```javascript
// Express DOES NOT catch thrown errors in async functions automatically!
app.get('/user', async (req, res, next) => {
  const user = await User.findById(req.params.id); // Throws Error!
  res.json(user); // Hangs forever or crashes node process!
});
```

### ✅ The Production Solution: `asyncHandler` Wrapper Pattern
Wrap every async handler in a utility that forwards rejections directly to `next(err)`:

```javascript
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Now any thrown error inside async/await automatically lands in Centralized Error Middleware!
app.get('/user', asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  res.json(user);
}));
```

---

## 🛡️ Production Centralized Error Handling Architecture

Create custom domain `ApiError` classes extending standard JS `Error`:

```javascript
class ApiError extends Error {
  constructor(statusCode, message, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(msg) { return new ApiError(400, msg); }
  static unauthorized(msg) { return new ApiError(401, msg); }
  static notFound(msg) { return new ApiError(404, msg); }
  static internal(msg) { return new ApiError(500, msg, false); }
}
```

---

## 🧪 Try It Yourself
Run the Express middleware & error handling demonstration:
```bash
node curriculum/05-express-middleware/async-handler-demo.js
```
