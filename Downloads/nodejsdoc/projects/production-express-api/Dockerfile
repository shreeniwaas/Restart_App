# Multi-stage security hardened production Dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json tsconfig.json ./
RUN npm ci
COPY src/ ./src
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

COPY package*.json ./
COPY --from=builder /app/dist ./dist
RUN npm ci --only=production

USER appuser
EXPOSE 3000
CMD ["node", "dist/server.js"]
