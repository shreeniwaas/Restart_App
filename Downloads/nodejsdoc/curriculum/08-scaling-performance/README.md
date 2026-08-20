# Module 08: Multi-Core Scaling & Worker Threads

Because Node.js operates on a single event-loop thread, CPU-heavy tasks (e.g. image processing, bcrypt password hashing, PDF generation, machine learning calculations) will freeze the entire HTTP server! This module covers **Worker Threads** and the **Cluster Module**.

---

## 🆚 Cluster Module vs Worker Threads

| Feature | Cluster Module (`node:cluster`) | Worker Threads (`node:worker_threads`) |
| :--- | :--- | :--- |
| **Model** | Multi-Process (Spawns N separate V8 instances). | Multi-Thread (Single process with shared memory V8 isolates). |
| **Memory** | Isolated memory space per process. | Shared Memory (`ArrayBuffer`, `SharedArrayBuffer`). |
| **Primary Use Case** | Horizontal scaling across CPU cores for I/O requests. | Offloading CPU-bound tasks without blocking the main event loop. |

---

## 🧵 Offloading Heavy Tasks with Worker Threads

```javascript
const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');

if (isMainThread) {
  // Main thread dispatches work to worker thread
  const worker = new Worker(__filename, { workerData: { number: 42 } });
  worker.on('message', (result) => console.log('Result from worker:', result));
} else {
  // Worker thread performs heavy computation without blocking main event loop
  const fibonacci = (n) => (n <= 1 ? n : fibonacci(n - 1) + fibonacci(n - 2));
  const result = fibonacci(workerData.number);
  parentPort.postMessage(result);
}
```

---

## 🧪 Try It Yourself
Run the Worker Thread demonstration script:
```bash
node curriculum/08-scaling-performance/worker-thread-pool-demo.js
```
