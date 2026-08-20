# Module 06: Database Integration, Connection Pooling & Redis Caching

Production APIs rely on SQL databases (e.g. PostgreSQL) managed via modern ORMs (e.g. Prisma / Kysely) and Redis in-memory key-value stores for lightning-fast caching and rate limiting.

---

## 🗄️ Database Connection Pool Tuning (PostgreSQL / Prisma)

Never open a new database TCP connection per HTTP request! Creating a PostgreSQL TLS connection takes ~50-100ms. Instead, maintain a shared **Connection Pool**.

```
HTTP Request 1 ──┐
HTTP Request 2 ──┼──> [ Connection Pool (max: 20 connections) ] ──> PostgreSQL Server
HTTP Request 3 ──┘
```

### Production Connection Pool Settings
- `max`: Maximum connections in pool (Default recommendation: `(CPU cores * 2) + effective_spindle_count`).
- `idleTimeoutMillis`: Time before closing idle connections (e.g. 30000ms).
- `connectionTimeoutMillis`: Maximum time to wait for a free pool socket before throwing timeout error (e.g. 2000ms).

---

## 🚀 Redis Cache-Aside Pattern (Read-Through Caching)

The **Cache-Aside** pattern minimizes DB read load and delivers sub-5ms responses.

```
                   ┌───────────────────┐
                   │  Incoming Request │
                   └─────────┬─────────┘
                             │
                             ▼
                   ┌───────────────────┐
                   │ Check Redis Cache │
                   └─────────┬─────────┘
                             │
               ┌─────────────┴─────────────┐
        Cache HIT                       Cache MISS
               │                           │
               ▼                           ▼
      Return Redis Data            Query SQL Database
                                           │
                                           ▼
                                   Set Redis Key (TTL)
                                           │
                                           ▼
                                    Return Response
```

---

## 🧪 Try It Yourself
Run the DB connection pool & Redis cache simulation script:
```bash
node curriculum/06-database-orm/db-pool-redis-demo.js
```
