# Module 02: Core Node.js Modules, Buffers & Streams

In high-throughput enterprise applications, handling raw binary data and large files efficiently without exhausting RAM is paramount. This module covers **Streams**, **Buffers**, **EventEmitter**, and the **File System**.

---

## 🌊 Understanding Streams & Backpressure

A **Stream** is an abstract interface for working with streaming data in Node.js. Instead of reading an entire file into memory (e.g. 2GB log file into RAM), streams process data chunk by chunk (typically 64KB chunks).

### Stream Types
1. **Readable**: Source of data (e.g. `fs.createReadStream`, `http.IncomingMessage`).
2. **Writable**: Destination for data (e.g. `fs.createWriteStream`, `http.ServerResponse`).
3. **Duplex**: Both Readable and Writable (e.g. TCP Socket).
4. **Transform**: Duplex stream that modifies data as it passes through (e.g. `zlib.createGzip`, `crypto.createCipheriv`).

### ⚠️ What is Backpressure?
If a Readable stream emits data faster than the Writable stream can handle, data buffers in memory, leading to RAM exhaustion and process crashes!

```
[Readable Stream] ──(100 MB/s)──> [Buffer Overflow!] ──(5 MB/s)──> [Writable Stream]
```

**Production Solution**: Always use `stream.pipeline()` or `Readable.pipe()`. `pipeline` automatically manages backpressure, handles stream cleanup, and forwards errors safely!

---

## 🔒 EventEmitter Memory Leaks & MaxListeners

The `EventEmitter` class powers HTTP servers, streams, and sockets.

### Production Warning: Event Listener Leaks
If you attach `.on('data', ...)` inside a request handler without calling `.off()` or `.removeListener()`, memory accumulates infinitely.

```javascript
// ❌ WRONG: Leaks memory per request
app.get('/events', (req, res) => {
  globalEmitter.on('user-joined', (user) => {
    res.write(JSON.stringify(user));
  });
});

// ✅ CORRECT: Clean up listener when connection closes
app.get('/events', (req, res) => {
  const handler = (user) => res.write(JSON.stringify(user));
  globalEmitter.on('user-joined', handler);
  
  req.on('close', () => {
    globalEmitter.off('user-joined', handler);
  });
});
```

---

## 🧪 Try It Yourself
Run the stream pipeline demonstration:
```bash
node curriculum/02-core-modules/stream-pipeline-demo.js
```
