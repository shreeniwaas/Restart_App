# Module 09: Enterprise Clean Architecture & Layered Design Patterns

In enterprise Node.js & Express applications, mixing HTTP routing, database queries, and business logic inside controller functions creates unmaintainable "spaghetti" code. 

---

## 🏛️ Layered Architecture Breakdown

```
 ┌─────────────────────────────────────────────────────────────┐
 │                    HTTP Routing Layer                       │
 │      (Express Routes, Parsers, Validation Middlewares)      │
 └──────────────────────────────┬──────────────────────────────┘
                                │ Calls Controller
                                ▼
 ┌─────────────────────────────────────────────────────────────┐
 │                    Controller Layer                         │
 │        (Extracts req params/body, returns HTTP responses)   │
 └──────────────────────────────┬──────────────────────────────┘
                                │ Calls Business Service
                                ▼
 ┌─────────────────────────────────────────────────────────────┐
 │                     Service Layer                           │
 │   (Domain Business Logic, Calculations, Auth rules, DTOs)   │
 └──────────────────────────────┬──────────────────────────────┘
                                │ Calls Repository
                                ▼
 ┌─────────────────────────────────────────────────────────────┐
 │                    Repository Layer                         │
 │     (Database queries - Prisma/SQL, Redis Caching calls)    │
 └─────────────────────────────────────────────────────────────┘
```

---

## 🔑 Key Clean Architecture Principles

1. **Controllers don't query databases**: Controllers only handle HTTP concerns (`req`, `res`, `status`).
2. **Services don't know about Express**: Services accept plain JavaScript objects/DTOs and return objects or throw domain errors. They can easily be re-used in CLI commands, GraphQL, or background workers without Express!
3. **Repositories encapsulate data access**: If you swap PostgreSQL for MongoDB or Prisma for TypeORM, only the Repository layer changes!

---

## 🧪 Try It Yourself
Run the clean architecture demonstration:
```bash
node curriculum/09-clean-architecture/clean-arch-demo.js
```
