# Production-Grade Express.js & TypeScript API Starter

A battle-tested, enterprise reference application built with **Clean Architecture** principles.

---

## 🏗️ Architectural Layers

- `src/controllers/`: Express HTTP controllers (receives `req`, calls services, returns `res`).
- `src/services/`: Pure TypeScript domain logic (decoupled from Express).
- `src/repositories/`: Database data-access layer (abstracts SQL/ORM calls).
- `src/middlewares/`: Validation (Zod), Authentication (JWT), Error Handling.
- `src/routes/`: Express Sub-routers.

---

## 🚀 How to Run

### Development Mode
```bash
npm install
npm run dev
```

### Production Docker Build
```bash
docker-compose up --build
```
