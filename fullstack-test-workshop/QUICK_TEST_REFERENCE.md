# Testing Guide - Quick Reference

## Overview

This e-commerce testing suite includes:
- **4 Integration Test Files**: Testing backend APIs in isolation
- **1 E2E Test File**: Testing complete user workflows
- **1,545 Lines of Test Code**: Comprehensive coverage

## File Locations

### Integration Tests (Backend API Testing)
```
tests/integration/
├── products.test.js      (140 lines)  - Product API tests
├── auth.test.js         (269 lines)  - Authentication API tests
├── cart.test.js         (318 lines)  - Shopping cart API tests
└── orders.test.js       (359 lines)  - Order management API tests
```

### E2E Tests (Full User Workflows)
```
tests/e2e/
└── shop.spec.js         (459 lines)  - Complete e-commerce flow tests
```

## Quick Commands

### Setup
```bash
# Install dependencies
npm install

# Install dev dependencies for testing
npm install -D vitest @playwright/test

# Update package.json with test scripts
npm set-script test:integration "vitest tests/integration/"
npm set-script test:e2e "playwright test"
npm set-script test "npm run test:integration && npm run test:e2e"
```

### Running Tests

#### Run All Tests
```bash
npm test
```

#### Run Integration Tests Only
```bash
npm run test:integration
# or
npx vitest tests/integration/
```

#### Run E2E Tests Only
```bash
npm run test:e2e
# or
npx playwright test tests/e2e/
```

#### Run Specific Test File
```bash
# Integration tests
npx vitest tests/integration/products.test.js
npx vitest tests/integration/auth.test.js
npx vitest tests/integration/cart.test.js
npx vitest tests/integration/orders.test.js

# E2E tests
npx playwright test tests/e2e/shop.spec.js
```

#### Run Single Test
```bash
# By test name (integration)
npx vitest tests/integration/products.test.js -t "should return array of 5 products"

# By test name (E2E)
npx playwright test -g "should display products on load"
```

#### Run with Watch Mode
```bash
# Rerun tests on file changes
npx vitest --watch tests/integration/
```

#### Run with Coverage
```bash
# Generate coverage report
npx vitest --coverage tests/integration/

# Coverage with HTML report
npx vitest --coverage --reporter=html
```

#### Run E2E with UI
```bash
# Interactive test UI
npx playwright test --ui tests/e2e/shop.spec.js

# Debug mode
npx playwright test --debug tests/e2e/shop.spec.js
```

#### Run E2E in Specific Browser
```bash
# Run in Chromium only
npx playwright test --project=chromium

# Run in Firefox only
npx playwright test --project=firefox

# Run in Safari only
npx playwright test --project=webkit
```

## Test Ports

Integration tests use unique ports to prevent conflicts:

| Test File | Port | Service |
|-----------|------|---------|
| products.test.js | 3456 | Product API |
| auth.test.js | 3457 | Auth API |
| cart.test.js | 3458 | Cart API |
| orders.test.js | 3459 | Orders API |
| E2E Tests | 5173 + 3000 | Vite + Express |

## Expected Test Results

### Integration Tests
```
products.test.js:     8 tests
auth.test.js:        10 tests
cart.test.js:        14 tests
orders.test.js:      14 tests
                    --------
TOTAL:               46 tests
```

### E2E Tests
```
shop.spec.js:        11 tests
                    --------
TOTAL:               11 tests
```

**Grand Total: 57+ passing tests**

## Test Structure

### Integration Tests Pattern
- Start Express server on unique port in `beforeAll`
- Use `fetch()` for HTTP requests
- Each test is independent and isolated
- Close server in `afterAll`

### E2E Tests Pattern
- Use Playwright for browser automation
- Test real UI with multiple browsers (Chromium, Firefox, WebKit)
- Use `data-testid` attributes for element selection
- API-assisted setup for faster tests

## Tips & Best Practices

### For Integration Tests
1. Each test is independent - can run in any order
2. Use unique ports to avoid conflicts
3. Test error cases (400, 401, 404, 409, 403)
4. Validate response structure, not just data
5. Use beforeAll/afterAll for setup/cleanup

### For E2E Tests
1. Use `data-testid` for reliable element selection
2. Wait for network idle for stability
3. Test user workflows, not implementation
4. Use API for setup to speed up tests
5. Check for error states and edge cases

## Troubleshooting

### Port Already in Use
```bash
lsof -i :3456  # Find process
kill -9 <PID>  # Kill process
```

### Tests Fail Intermittently
- Increase timeout: `it('test', async () => { ... }, 10000)`
- Add explicit waits: `await page.waitForLoadState('networkidle')`
- Check for race conditions

### E2E Tests Can't Find Elements
- Verify `data-testid` attribute exists in HTML
- Run with `--debug` flag to step through
- Use browser DevTools to inspect

### API Connection Fails
- Check Express server is running on correct port
- Verify CORS is enabled: `app.use(cors())`
- Check API routes are mounted

## Coverage by Feature

| Feature | Tests | Status |
|---------|-------|--------|
| Product listing | 8 | ✓ Complete |
| Product search | 2 | ✓ Complete |
| User registration | 4 | ✓ Complete |
| User login | 3 | ✓ Complete |
| User profile | 2 | ✓ Complete |
| Add to cart | 5 | ✓ Complete |
| Update cart | 3 | ✓ Complete |
| Remove from cart | 3 | ✓ Complete |
| Create order | 4 | ✓ Complete |
| Apply coupon | 1 | ✓ Complete |
| View orders | 4 | ✓ Complete |
| E2E workflows | 11 | ✓ Complete |

## Test Data Notes

- **Integration Tests**: Use in-memory data store (fresh per test)
- **E2E Tests**: Create unique users via API (timestamp in email)
- **No external dependencies**: All tests are self-contained
- **Data cleanup**: Automatic via beforeAll/afterAll

---

See `TEST_SUMMARY.md` for detailed test documentation.
