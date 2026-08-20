# JavaScript, Node.js & Express.js Zero to Advanced: Production-Grade Masterclass

Welcome to the ultimate repository and interactive learning platform for mastering **JavaScript**, **Node.js**, and **Express.js** from absolute language scratch fundamentals to enterprise production-grade architecture.

---

## 🌟 What's Inside This Repository

```
nodejsdoc/
├── 📚 curriculum/                # 13 Comprehensive Modules & Runnable Code Scripts
│   ├── 00-js-scratch-basics/  # Variables, Primitives vs Objects, Control Flow, Functions, Arrays, Destructuring
│   ├── 00-js-core-mastery/    # Execution Contexts, Closures, Prototypes, this, ESNext, Generational GC
│   ├── 01-engine-internals/    # V8 Engine, Event Loop Phases, Microtasks vs Macrotasks
│   ├── 02-core-modules/       # Streams, Buffers, EventEmitter, FileSystem, Path
│   ├── 03-async-mastery/      # Promises, Async/Await, Generators, AbortController
│   ├── 04-express-foundations/  # Express Routing, Params, Request Parsing, Headers
│   ├── 05-express-middleware/ # Middleware Chain, Async Handler Pattern, Centralized Error Handling
│   ├── 06-database-orm/       # PostgreSQL, Prisma ORM, Redis Caching, Connection Pooling
│   ├── 07-security-auth/      # OWASP Top 10, JWT + Refresh Tokens, Argon2, Helmet, Rate-Limiting
│   ├── 08-scaling-performance/# Cluster Module, Worker Threads, Memory Profiling, Compression
│   ├── 09-clean-architecture/ # Express Controller-Service-Repository Pattern, DI, DTOs
│   ├── 10-testing-qa/         # Vitest, Supertest for Express APIs, Autocannon Load Testing
│   └── 11-production-ops/     # Pino HTTP Logger, Prometheus Metrics, Graceful Shutdown, Docker
│
├── 🚀 projects/                  # Production-Grade Reference Application
│   └── production-express-api/  # Battle-tested, Enterprise TypeScript + Express API Boilerplate
│
└── 💻 dashboard/                 # Interactive Visual Academy (Vite + React Web App)
```

---

## ⚡ Quick Start

### 1. Launch the Visual Learning Dashboard
```bash
cd dashboard
npm install
npm run dev
```
Open `http://localhost:5173` in your browser to interact with JS memory sandboxes, array transformation visualizers, event loop simulators, Express middleware execution pipelines, and security audit tools.

### 2. Explore & Run JavaScript & Core Node.js / Express Scripts
```bash
# Execute any curriculum exercise directly:
node curriculum/00-js-scratch-basics/01-variables-datatypes-operators.js
node curriculum/00-js-scratch-basics/03-functions-and-arrays-mastery.js
node curriculum/00-js-core-mastery/closures-context-demo.js
node curriculum/01-engine-internals/event-loop-demo.js
node curriculum/05-express-middleware/async-handler-demo.js
```

### 3. Run the Production Express API Starter
```bash
cd projects/production-express-api
npm install
npm run dev
```

---

## 🎯 Learning Path Overview

| Level | Focus | Key Topics |
| :--- | :--- | :--- |
| **Absolute Zero (Scratch)** | **JavaScript Language Basics** | Variables (`let`/`const`), Primitives vs References, Stack vs Heap, Truthy/Falsy, `if`/`switch`, `for`/`while`/`for...of`, Functions, Array methods (`map`/`filter`/`reduce`), Destructuring, `try/catch`. |
| **JS Core & Engine** | **JavaScript Core Engine Language Mastery** | Lexical Scoping, Execution Contexts & TDZ, Closures, Prototypal Chain, `this` Binding Rules, ES6+ Generators & WeakMap, V8 Generational Garbage Collection. |
| **0 to 1** | **Node.js Engine & Asynchronous Foundations** | V8 execution, Event Loop 6 phases, Non-blocking I/O, Streams & Backpressure, Buffers, Promises. |
| **1 to 2** | **Express.js Architecture & Middleware Mechanics** | Custom middleware design, req/res lifecycle, Async error wrappers, Route grouping, Request validation (Zod). |
| **2 to 3** | **Production Security, DB & Caching** | OWASP Node.js Top 10, Helmet headers, CORS policies, JWT auth with Redis token revocation, Prisma ORM + PostgreSQL pooling. |
| **3 to Enterprise** | **Clean Architecture & Scalability** | Controller-Service-Repository pattern, Worker Threads, Cluster module, Pino structured logging, Vitest/Supertest, Docker multi-stage builds. |

---

## 📜 License
MIT - Feel free to use this masterclass guide and production code for learning and production projects.
