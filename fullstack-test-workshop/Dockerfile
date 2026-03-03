# ============================================
# Fullstack Test Workshop — Dockerfile
# ============================================
# วิธีใช้:
#   docker-compose up app             → รันแอปเต็ม (Frontend + Backend)
#   docker-compose run test-unit      → รัน Unit Tests
#   docker-compose run test-integration → รัน Integration Tests
#   docker-compose run test-strategies → รัน Testing Strategies
#   docker-compose run test-e2e       → รัน E2E Tests

# ---- Stage 1: Base (install dependencies) ----
FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# ---- Stage 2: Build Frontend ----
FROM base AS build
RUN npm run build

# ---- Stage 3: Production (Frontend + Backend ในตัวเดียว) ----
FROM node:20-alpine AS production
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY server/ ./server/
COPY --from=build /app/dist ./dist
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "server/index.js"]

# ---- Stage 4: Unit Tests ----
FROM base AS test-unit
CMD ["npx", "vitest", "run", "tests/unit"]

# ---- Stage 5: Component Tests ----
FROM base AS test-component
CMD ["npx", "vitest", "run", "tests/component"]

# ---- Stage 6: Integration Tests ----
FROM base AS test-integration
CMD ["npx", "vitest", "run", "tests/integration"]

# ---- Stage 7: Testing Strategies (Mock/Stub/Spy) ----
FROM base AS test-strategies
CMD ["npx", "vitest", "run", "tests/strategies"]

# ---- Stage 8: Performance Tests ----
FROM base AS test-performance
CMD ["npx", "vitest", "run", "tests/performance"]

# ---- Stage 9: Exercises ----
FROM base AS test-exercises
CMD ["npx", "vitest", "run", "tests/exercises"]

# ---- Stage 10: TDD ----
FROM base AS test-tdd
CMD ["npx", "vitest", "run", "tests/tdd"]

# ---- Stage 11: All Vitest Tests ----
FROM base AS test-all
CMD ["npx", "vitest", "run"]

# ---- Stage 12: E2E Tests (Playwright) ----
FROM mcr.microsoft.com/playwright:v1.40.0-focal AS test-e2e
WORKDIR /app
COPY package*.json ./
RUN npm install
RUN npx playwright install --with-deps
COPY . .
RUN npm run build
ENV NODE_ENV=production
ENV BASE_URL=http://localhost:3000
ENV DOCKER=true
CMD ["sh", "-c", "node server/index.js & sleep 2 && npx playwright test --project=chromium"]
