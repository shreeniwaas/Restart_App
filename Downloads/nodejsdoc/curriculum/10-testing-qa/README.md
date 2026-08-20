# Module 10: Enterprise Testing & Quality Assurance (Vitest & Supertest)

Production code requires automated tests to guarantee zero regressions. In Node.js Express applications, we write **Unit Tests** for services and **Integration Tests** for HTTP API endpoints using **Vitest** and **Supertest**.

---

## 🧪 Testing Pyramid in Express

```
         / \
        /   \     E2E / Load Tests (k6 / Autocannon)
       /-----\
      / Integration \   Supertest + In-Memory Test DB (PostgreSQL / SQLite)
     /---------------\
    /   Unit Tests    \  Vitest / Jest (Testing Services & Business Logic in Isolation)
   /-------------------\
```

---

## ⚡ Supertest Integration Pattern

`supertest` allows testing Express apps **without binding to an HTTP network port**! It injects fake request objects into `app` directly.

```javascript
const request = require('supertest');
const app = require('../app'); // Express app instance

describe('GET /api/v1/health', () => {
  it('should return status 200 and UP message', async () => {
    const response = await request(app)
      .get('/api/v1/health')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body.status).toBe('UP');
  });
});
```

---

## 📊 Load Testing with Autocannon

Test HTTP throughput under high concurrency:
```bash
npx autocannon -c 100 -d 10 http://localhost:3000/api/v1/users
```

---

## 🧪 Try It Yourself
Run the Express test demonstration script:
```bash
node curriculum/10-testing-qa/express-test-demo.js
```
