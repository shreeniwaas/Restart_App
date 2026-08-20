# Module 11: Production Ops, Observability & Docker Multi-Stage Deployment

Deploying Express APIs into production Kubernetes clusters or Docker containers requires **Structured Logging**, **Observability Metrics**, **Health Checks**, and **Graceful Shutdowns**.

---

## 🪵 Structured Logging with Pino

Never use `console.log()` in production! `console.log` is synchronous, slow, and formats unparseable strings. Use **Pino** for ultra-fast, structured JSON logging.

```json
{"level":30,"time":1692450000000,"pid":1234,"hostname":"app-pod-1","reqId":"req-abc-123","method":"GET","url":"/users","status":200,"responseTime":12,"msg":"request completed"}
```

---

## 🛑 Production Graceful Shutdown Lifecycle

When Kubernetes restarts a container or deploys a new version, it sends a `SIGTERM` signal. If your app terminates abruptly, active user HTTP requests are killed!

### Shutdown Steps
1. Stop accepting **new** HTTP requests (`server.close()`).
2. Allow ongoing requests to finish within a deadline (e.g. 10s timeout).
3. Drain database connection pools (PostgreSQL/Prisma).
4. Disconnect Redis clients and queue workers.
5. Exit process with code `0`.

```javascript
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

function gracefulShutdown(signal) {
  console.log(`Received ${signal}. Starting graceful shutdown...`);
  server.close(async () => {
    console.log('HTTP server closed.');
    await prisma.$disconnect();
    await redisClient.quit();
    process.exit(0);
  });
}
```

---

## 🐳 Security Hardened Multi-Stage Dockerfile

```dockerfile
# Stage 1: Build & Prune Dependencies
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json tsconfig.json ./
RUN npm ci
COPY src/ ./src
RUN npm run build
RUN npm prune --production

# Stage 2: Minimal Distroless Production Image
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

COPY package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# Run as Non-Root User for Container Security!
USER appuser
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

---

## 🧪 Try It Yourself
Run the Graceful Shutdown demonstration script:
```bash
node curriculum/11-production-ops/graceful-shutdown-demo.js
```
