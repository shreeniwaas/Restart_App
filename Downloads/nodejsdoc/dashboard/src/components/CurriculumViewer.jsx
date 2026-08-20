import React, { useState } from 'react';
import { BookOpen, Terminal, CheckCircle2, ChevronRight, Copy, Check } from 'lucide-react';

export default function CurriculumViewer() {
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const modules = [
    {
      id: '00-A',
      title: 'Module 00-A: JS Absolute Scratch Basics (Zero to Hero)',
      level: 'ABSOLUTE BEGINNER',
      cmd: 'node curriculum/00-js-scratch-basics/01-variables-datatypes-operators.js',
      desc: 'Master JavaScript fundamentals: Variables (let/const), Primitives vs Objects, Control Flow, Functions, Arrow Functions, Array Methods (map/filter/reduce), Destructuring, and Error Handling.',
      topics: ['Variables, Scope & Dynamic Typing', 'Primitive Stack vs Object Heap', 'Control Flow & Conditionals', 'Array Methods (map, filter, reduce)'],
      code: `const numbers = [10, 25, 40, 5];
const doubledEvens = numbers
  .filter(num => num % 2 === 0)
  .map(num => num * 2); // [20, 80]`
    },
    {
      id: '00-B',
      title: 'Module 00-B: JS Core Engine & Language Foundations',
      level: 'LANGUAGE MASTER',
      cmd: 'node curriculum/00-js-core-mastery/closures-context-demo.js',
      desc: 'Master Execution Contexts, Hoisting, Temporal Dead Zone (TDZ), Lexical Scoping, Closures, Prototypal Chain, this binding rules, and Generational V8 Garbage Collection.',
      topics: ['Execution Context & Lexical Scope', 'Closures & Private Encapsulation', 'Prototypal Inheritance & `this` Rules', 'Generators, WeakMap & ESNext Features'],
      code: `function createCounter(initial = 0) {
  let count = initial; // Encapsulated in Closure
  return () => ++count;
}
const counter = createCounter(10);
console.log(counter()); // 11`
    },
    {
      id: '01',
      title: 'Module 01: V8 Engine & Event Loop Internals',
      level: 'ZERO TO FOUNDATION',
      cmd: 'node curriculum/01-engine-internals/event-loop-demo.js',
      desc: 'Understand how V8 Call Stack, Memory Heap, process.nextTick microtasks, and the 6 Libuv event loop phases process concurrent code without blocking.',
      topics: ['V8 Call Stack vs Heap', 'Microtask Queues (nextTick vs Promises)', '6 Libuv Event Loop Phases', 'Preventing Main Thread CPU Blocking'],
      code: `console.log('1. Main Thread Starts');
setTimeout(() => console.log('3. Timers Phase'), 0);
process.nextTick(() => console.log('2. Microtask nextTick'));
console.log('Main Thread Ends');`
    },
    {
      id: '02',
      title: 'Module 02: Core Node.js Modules & Streams',
      level: 'CORE MECHANICS',
      cmd: 'node curriculum/02-core-modules/stream-pipeline-demo.js',
      desc: 'Master Readable, Writable, Duplex, and Transform streams. Handle stream backpressure efficiently with stream.pipeline and avoid EventEmitter memory leaks.',
      topics: ['Readable / Writable / Transform Streams', 'Stream Backpressure Management', 'EventEmitter Memory Leaks', 'Buffer & FS Promises'],
      code: `const { pipeline } = require('stream/promises');
await pipeline(
  fs.createReadStream('large-log.txt'),
  zlib.createGzip(),
  fs.createWriteStream('compressed.gz')
);`
    },
    {
      id: '03',
      title: 'Module 03: Asynchronous Mastery & Resilient Patterns',
      level: 'ADVANCED ASYNC',
      cmd: 'node curriculum/03-async-mastery/async-patterns-demo.js',
      desc: 'Build enterprise resilient async pipelines using AbortController cancellation, exponential backoff with jitter retry, and Promise combinators.',
      topics: ['Promise.allSettled vs Promise.any', 'AbortController Request Timeouts', 'Exponential Backoff with Jitter', 'Circuit Breaker Pattern'],
      code: `async function retryWithBackoff(fn, retries = 3, delay = 200) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try { return await fn(); }
    catch (err) {
      if (attempt === retries) throw err;
      await new Promise(r => setTimeout(r, delay * Math.pow(2, attempt - 1)));
    }
  }
}`
    },
    {
      id: '04',
      title: 'Module 04: Express.js Routing Foundations',
      level: 'EXPRESS MASTERCLASS',
      cmd: 'node curriculum/04-express-foundations/express-foundations-demo.js',
      desc: 'Learn Express internal layer stack routing architecture, req/res prototype enhancements, payload limits, and express.Router sub-modules.',
      topics: ['Express Router Composition', 'Route Parameters & Query Parsing', 'Payload Size Guard Middleware', 'Response Prototype Helpers'],
      code: `const express = require('express');
const app = express();
app.use(express.json({ limit: '10kb' }));
app.use('/api/v1/users', userRouter);`
    },
    {
      id: '05',
      title: 'Module 05: Express Middleware & Error Handling',
      level: 'PRODUCTION EXPRESS',
      cmd: 'node curriculum/05-express-middleware/async-handler-demo.js',
      desc: 'Solve the Express async unhandled rejection bug using higher-order asyncHandler wrappers and centralized 4-arity error middlewares.',
      topics: ['(req, res, next) Control Flow', 'Async Error Handler Pattern', '4-Arity Error Middleware (err, req, res, next)', 'Custom ApiError Class Hierarchy'],
      code: `const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({ success: false, error: err.message });
});`
    },
    {
      id: '06',
      title: 'Module 06: Database ORM Pooling & Redis Caching',
      level: 'ENTERPRISE DATA',
      cmd: 'node curriculum/06-database-orm/db-pool-redis-demo.js',
      desc: 'Integrate PostgreSQL with connection pool tuning and implement the sub-5ms Redis Cache-Aside pattern.',
      topics: ['PostgreSQL Pool Sizing', 'Prisma ORM Integration', 'Redis Cache-Aside Pattern', 'Cache Invalidation Strategies'],
      code: `async function getCachedUser(id) {
  const cached = await redis.get(\`user:\${id}\`);
  if (cached) return JSON.parse(cached);
  const dbUser = await db.user.findUnique({ where: { id } });
  await redis.set(\`user:\${id}\`, JSON.stringify(dbUser), 'EX', 60);
  return dbUser;
}`
    },
    {
      id: '07',
      title: 'Module 07: Security Hardening & OWASP Standards',
      level: 'ENTERPRISE SECURITY',
      cmd: 'node curriculum/07-security-auth/security-hardening-demo.js',
      desc: 'Protect APIs against OWASP Top 10 vulnerabilities with Helmet headers, CORS policies, Express Rate limiting, and Dual JWT Auth.',
      topics: ['Helmet HTTP Headers', 'Express Rate Limiting', 'Zod Input Sanitization', 'JWT Access + HTTP-Only Refresh Cookies'],
      code: `app.use(helmet());
app.use('/api/v1/auth', rateLimit({ windowMs: 15 * 60 * 1000, max: 5 }));`
    },
    {
      id: '08',
      title: 'Module 08: Multi-Core Scaling & Worker Threads',
      level: 'HIGH PERFORMANCE',
      cmd: 'node curriculum/08-scaling-performance/worker-thread-pool-demo.js',
      desc: 'Scale Node across multi-core CPUs using the Cluster module and offload heavy computations to Worker Threads.',
      topics: ['Cluster Module Horizontal Scaling', 'Worker Threads Shared Memory', 'Offloading CPU-bound tasks', 'V8 Heap Memory Snapshots'],
      code: `const { Worker, isMainThread, parentPort } = require('worker_threads');
if (isMainThread) {
  const worker = new Worker(__filename);
} else {
  // Heavy computation in worker isolate
}`
    },
    {
      id: '09',
      title: 'Module 09: Enterprise Clean Architecture',
      level: 'SYSTEM ARCHITECT',
      cmd: 'node curriculum/09-clean-architecture/clean-arch-demo.js',
      desc: 'Decouple Express routes from business logic using Controller -> Service -> Repository layered architecture with Dependency Injection.',
      topics: ['Layered Separation of Concerns', 'Dependency Injection', 'Controller-Service-Repository Pattern', 'DTO Data Transfer Objects'],
      code: `class UserService {
  constructor(userRepo) { this.userRepo = userRepo; }
  async getUser(id) { return this.userRepo.findById(id); }
}`
    },
    {
      id: '10',
      title: 'Module 10: Enterprise Testing & Supertest',
      level: 'QUALITY ASSURANCE',
      cmd: 'node curriculum/10-testing-qa/express-test-demo.js',
      desc: 'Write unit tests for services with Vitest and integration HTTP route tests with Supertest.',
      topics: ['Vitest Test Runner', 'Supertest Integration Testing', 'Mocking Repositories', 'Autocannon Load Testing'],
      code: `const request = require('supertest');
const app = require('../app');
it('GET /health returns 200', async () => {
  await request(app).get('/health').expect(200);
});`
    },
    {
      id: '11',
      title: 'Module 11: Production Ops & Docker Deployment',
      level: 'ENTERPRISE PRODUCTION',
      cmd: 'node curriculum/11-production-ops/graceful-shutdown-demo.js',
      desc: 'Deploy to Docker/Kubernetes with Pino structured JSON logging, Prometheus metrics, and SIGTERM graceful shutdown handlers.',
      topics: ['Fast Pino JSON Logging', 'SIGTERM Graceful Shutdown', 'Multi-Stage Security Dockerfile', 'Prometheus Metrics & Readiness Checks'],
      code: `process.on('SIGTERM', () => {
  server.close(async () => {
    await db.disconnect();
    process.exit(0);
  });
});`
    }
  ];

  const currentMod = modules[activeModuleIndex];

  const handleCopyCmd = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Module Navigation List */}
      <div className="glass-panel p-4 space-y-2">
        <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold px-3 py-2 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-emerald-400" /> 13 Masterclass Modules
        </h3>
        <div className="space-y-1 max-h-[600px] overflow-y-auto pr-1">
          {modules.map((m, idx) => {
            const isActive = activeModuleIndex === idx;
            return (
              <button
                key={m.id}
                onClick={() => setActiveModuleIndex(idx)}
                className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between text-xs font-medium ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/10 border border-emerald-500/40 text-emerald-300 shadow-md font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <span className={`w-6 h-6 rounded-md flex items-center justify-center font-mono text-[10px] ${
                    isActive ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {m.id}
                  </span>
                  <span className="truncate">{m.title.split(':')[1]}</span>
                </div>
                <ChevronRight className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-emerald-400' : 'text-slate-600'}`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Module Detail Content */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Detail Header */}
        <div className="glass-panel p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md">
              {currentMod.level}
            </span>
            <span className="text-xs font-mono text-slate-400">Module {currentMod.id} of 13</span>
          </div>

          <h2 className="text-2xl font-bold text-slate-100">{currentMod.title}</h2>
          <p className="text-sm text-slate-300 leading-relaxed">{currentMod.desc}</p>

          {/* Execution Command Box */}
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between gap-3 font-mono text-xs text-emerald-400">
            <div className="flex items-center gap-2 truncate">
              <Terminal className="w-4 h-4 text-slate-500 flex-shrink-0" />
              <span className="truncate">$ {currentMod.cmd}</span>
            </div>
            <button
              onClick={() => handleCopyCmd(currentMod.cmd, activeModuleIndex)}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md text-[11px] flex items-center gap-1 transition"
            >
              {copiedIndex === activeModuleIndex ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedIndex === activeModuleIndex ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Topics Grid */}
        <div className="glass-panel p-6 space-y-3">
          <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 font-semibold">Key Production Mastery Topics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentMod.topics.map((topic, i) => (
              <div key={i} className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 flex items-center gap-2.5 text-xs text-slate-200 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{topic}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Code Snippet Box */}
        <div className="glass-panel p-6 space-y-3">
          <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 font-semibold">Production Code Pattern</h3>
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-emerald-300 font-mono text-xs overflow-x-auto leading-relaxed">
            <pre>{currentMod.code}</pre>
          </div>
        </div>

      </div>

    </div>
  );
}
