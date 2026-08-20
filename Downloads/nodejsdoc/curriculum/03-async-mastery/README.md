# Module 03: Asynchronous Mastery & Resilient Design Patterns

Writing production async JavaScript requires more than `async/await`. In distributed microservices, APIs fail, networks drop, and requests time out. This module covers **Promises**, **AbortController**, **Exponential Backoff**, and **Concurrency Limiting**.

---

## ⚡ Promise Combinators Matrix

| Method | Behavior | Production Use Case |
| :--- | :--- | :--- |
| `Promise.all([p1, p2])` | Fails fast on **first rejection**. | When all operations are strictly required (e.g. multi-table fetch). |
| `Promise.allSettled([p1, p2])` | Always resolves with status array `[{ status: 'fulfilled' \| 'rejected', value/reason }]`. | Batch processing where individual failures shouldn't abort the entire job. |
| `Promise.race([p1, p2])` | Settles as soon as **first promise settles** (win or lose). | Timeout handling patterns. |
| `Promise.any([p1, p2])` | Resolves on **first fulfilled promise**. Ignores rejections unless ALL reject. | Redundant fallback fetching (e.g. multi-region CDN read). |

---

## 🛡️ Production Design Pattern: Retry with Exponential Backoff & Jitter

When calling 3rd party APIs (e.g. Stripe, AWS S3), temporary network glitches occur. Retrying immediately floods the failing server ("thundering herd").

### Formula
$$ \text{delay} = \min(\text{maxDelay}, \text{initialDelay} \times 2^{\text{attempt}}) + \text{jitter} $$

```javascript
async function retryWithBackoff(fn, retries = 3, delay = 500) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt === retries) throw err;
      const jitter = Math.random() * 100;
      const backoff = delay * Math.pow(2, attempt - 1) + jitter;
      console.log(`[Attempt ${attempt} Failed] Retrying in ${Math.round(backoff)}ms...`);
      await new Promise(r => setTimeout(r, backoff));
    }
  }
}
```

---

## 🛑 Modern Request Cancellation with `AbortController`

Always allow HTTP requests to be canceled when the user aborts or when a timeout triggers!

```javascript
const controller = new AbortController();
const { signal } = controller;

// Abort request after 3000ms timeout
const timeoutId = setTimeout(() => controller.abort(), 3000);

try {
  const response = await fetch('https://api.example.com/data', { signal });
  const data = await response.json();
} catch (err) {
  if (err.name === 'AbortError') {
    console.error('Request timed out and was aborted!');
  }
} finally {
  clearTimeout(timeoutId);
}
```

---

## 🧪 Try It Yourself
Run the async patterns demonstration:
```bash
node curriculum/03-async-mastery/async-patterns-demo.js
```
