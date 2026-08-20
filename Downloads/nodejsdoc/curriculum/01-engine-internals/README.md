# Module 01: Node.js Engine & Event Loop Internals

To build production-grade Node.js applications, you must understand how the single-threaded runtime handles thousands of concurrent requests without blocking.

---

## 🔬 V8 & Libuv Architecture Overview

Node.js consists of three core layers:
1. **JavaScript Engine (V8)**: Compiles JS to machine code, manages the Call Stack and Memory Heap (Garbage Collector).
2. **System Library (Libuv)**: A C library that provides the **Event Loop** and manages asynchronous I/O via OS kernel primitives (epoll/kqueue/IOCP) or the Libuv Thread Pool (default 4 threads).
3. **Node.js Core C++ Binding Layer**: Bridges JS code with system APIs (fs, net, crypto, stream).

```
 +-------------------------------------------------------+
 |                 JavaScript Application                |
 +-------------------------------------------------------+
 |               Node.js Standard Library                |
 |            (fs, http, path, events, crypto)           |
 +-------------------------------------------------------+
 |          Node.js C++ Bindings & Core Modules          |
 +---------------------------+---------------------------+
 |       Google V8           |          Libuv            |
 |  (JS Engine, Memory, GC)  | (Event Loop, Thread Pool) |
 +---------------------------+---------------------------+
```

---

## 🔄 The 6 Phases of the Libuv Event Loop

The Event Loop executes continuously in a single thread. Each tick of the loop runs through **6 distinct phases**:

```
   ┌───────────────────────────┐
┌─>│          Timers           │ execute setTimeout() / setInterval()
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │     Pending Callbacks     │ execute I/O callbacks deferred from previous tick
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │    Idle, Prepare          │ used internally by Libuv
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │          Poll             │ retrieve new I/O events (HTTP, DB, FS)
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │          Check            │ execute setImmediate() callbacks
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │     Close Callbacks       │ execute socket.on('close') callbacks
└─┴──────────────┬─────────────┘
```

### Microtask Queues (Executed AFTER EVERY PHASE before moving to the next!)
In addition to the 6 phases, Node.js maintains **Microtask Queues**:
1. `process.nextTick()` Queue (Highest priority in microtasks)
2. `Promise.then() / async / await` Queue

> **CRITICAL RULE**: Between ANY phase of the event loop, Node.js drains the entire Microtask Queue before moving on. Infinite recursion of `process.nextTick` will starve the Event Loop!

---

## 🛑 Common Anti-Patterns vs Production Best Practices

| Anti-Pattern | Production Best Practice |
| :--- | :--- |
| Running heavy synchronous CPU loops (`JSON.parse` of 100MB, sorting large arrays) on main thread. | Offload CPU-heavy computation to **Worker Threads** (`worker_threads` module). |
| Recursively calling `process.nextTick()` | Use `setImmediate()` to yield control back to the event loop. |
| Using synchronous FS calls (`fs.readFileSync`) in Express request handlers. | Always use async non-blocking APIs (`fs.promises` or streams). |

---

## 🧪 Try It Yourself
Run the accompanying demonstration script:
```bash
node curriculum/01-engine-internals/event-loop-demo.js
```
