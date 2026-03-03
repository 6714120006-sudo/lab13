# Fullstack Test Workshop

E-Commerce Testing Workshop — Vue 3 + Express.js + Docker

## Quick Start (Docker)

```bash
# Build & run the full app
docker-compose build app
docker-compose up app
# Open http://localhost:3000

# Run tests
docker-compose run test-unit
docker-compose run test-component
docker-compose run test-integration
docker-compose run test-strategies
docker-compose run test-performance
docker-compose run test-exercises
docker-compose run test-tdd
docker-compose run test-all
docker-compose run test-e2e
```

## Quick Start (Local)

```bash
npm install

# Dev mode (frontend + backend)
npm run server &    # Backend on :3000
npm run dev         # Frontend on :5173

# Run tests
npm test              # Unit tests
npm run test:all      # All Vitest tests
npm run test:e2e      # E2E (Playwright)
```

## Labs

Open `docs/index.html` in browser to view all 10 labs:

1. Docker Build & Run
2. Explore the App
3. Unit Testing
4. Component Testing
5. Integration Testing
6. E2E Testing
7. Testing Strategies (Mock/Stub/Spy)
8. Performance Testing
9. Exercises
10. TDD

## Tech Stack

- **Frontend**: Vue 3 (Composition API)
- **Backend**: Express.js + JWT + bcryptjs
- **Testing**: Vitest + Vue Test Utils + Playwright
- **Container**: Docker multi-stage build
