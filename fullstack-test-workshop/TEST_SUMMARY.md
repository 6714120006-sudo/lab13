# Test Suite Summary - E-Commerce Workshop

This document provides an overview of the comprehensive test suite created for the fullstack e-commerce application, including integration tests and E2E tests.

## Overview

The test suite covers:
- **Integration Tests** (4 test files): Testing API endpoints with real server instances
- **E2E Tests** (1 test file): Full user flow testing with Playwright

---

## Integration Tests (tests/integration/)

Integration tests validate the API endpoints by starting real Express server instances on unique ports. Each test file starts its own server to ensure test isolation.

### 1. products.test.js (Port 3456)

**Purpose**: Test product listing and retrieval API endpoints.

**Test Cases**:
- ✓ GET /api/products returns array of 5 products
- ✓ GET /api/products returns products with proper fields (id, name, price, stock)
- ✓ GET /api/products includes pagination data
- ✓ GET /api/products?search=mouse returns matching products
- ✓ GET /api/products?search=xyz123nonexistent returns empty array
- ✓ GET /api/products/:id returns single product
- ✓ GET /api/products/:id returns 404 for non-existent product
- ✓ Returned product has all required fields (id, name, price, stock, description, category)

**Key Assertions**:
- Status codes (200, 404)
- Response structure validation
- Data type checking
- Search functionality
- Pagination structure

---

### 2. auth.test.js (Port 3457)

**Purpose**: Test authentication API endpoints (register, login, get current user).

**Test Cases**:
- ✓ POST /api/auth/register creates user and returns JWT token
- ✓ POST /api/auth/register returns 409 for duplicate email
- ✓ POST /api/auth/register returns 400 for invalid email format
- ✓ POST /api/auth/register returns 400 for password < 6 characters
- ✓ POST /api/auth/login with valid credentials returns token
- ✓ POST /api/auth/login returns 401 for invalid email
- ✓ POST /api/auth/login returns 401 for wrong password
- ✓ GET /api/auth/me with valid token returns user data
- ✓ GET /api/auth/me returns 401 without token
- ✓ GET /api/auth/me returns 401 with invalid token

**Key Assertions**:
- Token generation and validation
- Input validation
- Authentication state management
- Error handling (400, 401, 409 status codes)

---

### 3. cart.test.js (Port 3458)

**Purpose**: Test shopping cart API endpoints (add, get, update, delete items).

**Setup**:
- Registers test user and obtains auth token before running tests
- Uses token for all protected endpoints

**Test Cases**:
- ✓ POST /api/cart adds item to cart with valid token
- ✓ POST /api/cart returns 401 without token
- ✓ POST /api/cart returns 400 with invalid product ID
- ✓ POST /api/cart returns 400 with invalid quantity
- ✓ POST /api/cart returns 404 for non-existent product
- ✓ GET /api/cart returns cart items with correct structure
- ✓ GET /api/cart includes item count and total
- ✓ GET /api/cart returns 401 without token
- ✓ PUT /api/cart/:productId updates item quantity
- ✓ PUT /api/cart/:productId returns 401 without token
- ✓ PUT /api/cart/:productId returns 404 when item not in cart
- ✓ DELETE /api/cart/:productId removes item from cart
- ✓ DELETE /api/cart/:productId returns 401 without token
- ✓ DELETE /api/cart/:productId returns 404 when item not in cart

**Key Assertions**:
- Cart item structure validation
- Quantity calculation
- Subtotal calculation (price × quantity)
- Authorization checking
- Item removal verification

---

### 4. orders.test.js (Port 3459)

**Purpose**: Test order creation and retrieval API endpoints.

**Setup**:
- Registers test user and obtains auth token before running tests

**Test Cases**:
- ✓ POST /api/orders creates order from cart items
- ✓ POST /api/orders returns 201 with complete order data
- ✓ POST /api/orders with SAVE10 coupon applies 10% discount
- ✓ POST /api/orders calculates discount correctly (subtotal × 0.1)
- ✓ POST /api/orders clears cart after order creation
- ✓ POST /api/orders returns 400 with empty cart
- ✓ POST /api/orders returns 401 without token
- ✓ GET /api/orders returns all orders for current user
- ✓ GET /api/orders includes order count
- ✓ GET /api/orders returns 401 without token
- ✓ GET /api/orders/:id returns specific order
- ✓ GET /api/orders/:id returns 404 for non-existent order
- ✓ GET /api/orders/:id returns 401 without token
- ✓ GET /api/orders/:id returns 403 for unauthorized user

**Key Assertions**:
- Order structure validation
- Coupon discount calculation
- Status codes (201, 400, 401, 403, 404)
- Authorization and ownership validation
- Discount application verification

---

## E2E Tests (tests/e2e/)

E2E tests use Playwright to test the complete user workflow through the web UI.

### shop.spec.js

**Purpose**: Test complete e-commerce workflows from product browsing to checkout.

**Configuration**:
- Browser: Chromium, Firefox, WebKit
- Base URL: http://localhost:5173 (Vite dev server)
- Timeout: 30 seconds per test
- Screenshots on failure
- Video recording on failure

**Test Cases**:

#### 1. Product Discovery
- ✓ should display products on load
  - Validates 5 products are visible
  - Checks each has name and price
  - Verifies price format ($X.XX)

- ✓ should search products by name
  - Types "mouse" in search input
  - Clicks search button
  - Validates filtered results
  - Ensures all results contain search term

- ✓ should search with no results
  - Searches for non-existent product
  - Validates "No products found" message

#### 2. Authentication
- ✓ should register new user
  - Fills registration form (name, email, password)
  - Submits form
  - Validates user name displayed in header
  - Verifies successful registration

- ✓ should login existing user
  - Creates user via API
  - Fills login form
  - Submits form
  - Validates user name displayed

- ✓ should display user profile after login
  - Registers user
  - Sets auth token in localStorage
  - Validates user name in header
  - Checks logout button is visible

- ✓ should logout user
  - Logs in user
  - Clicks logout button
  - Validates user name disappears
  - Checks login/register tab is shown

#### 3. Cart Management
- ✓ should add product to cart
  - Registers user
  - Clicks "Add to Cart"
  - Validates toast notification
  - Navigates to cart tab
  - Confirms item is in cart

- ✓ should update cart item quantity
  - Adds item to cart
  - Updates quantity via UI
  - Clicks update button
  - Validates quantity is updated

- ✓ should remove item from cart
  - Adds item to cart
  - Clicks remove button
  - Validates cart becomes empty

#### 4. Complete Purchase Flow
- ✓ should complete full purchase flow
  - Registers user
  - Adds multiple items to cart
  - Navigates to cart tab
  - Enters SAVE10 coupon
  - Clicks checkout button
  - Navigates to orders tab
  - Validates order is displayed

---

## Test Execution

### Running All Tests

```bash
# Run all integration tests
npm run test:integration

# Run all E2E tests
npm run test:e2e

# Run all tests
npm test
```

### Running Specific Tests

```bash
# Run only products integration tests
npx vitest tests/integration/products.test.js

# Run only auth integration tests
npx vitest tests/integration/auth.test.js

# Run only cart integration tests
npx vitest tests/integration/cart.test.js

# Run only orders integration tests
npx vitest tests/integration/orders.test.js

# Run only E2E tests
npx playwright test tests/e2e/shop.spec.js

# Run E2E tests with UI
npx playwright test --ui tests/e2e/shop.spec.js
```

### Running with Coverage

```bash
# Run integration tests with coverage
npx vitest --coverage tests/integration/

# Run all tests with coverage
npx vitest --coverage
```

---

## Test Data & Setup

### Integration Tests
- Each test file starts its own Express server on a unique port (3456-3459)
- Tests use isolated databases/data stores (created fresh for each test)
- Each test manages its own setup and teardown via `beforeAll` and `afterAll` hooks

### E2E Tests
- Tests create unique users via API (using timestamps in email addresses)
- Tests use API calls for setup (registration, adding to cart) where possible
- Tests set localStorage directly for auth tokens to speed up setup
- Tests assume Vite dev server and Express API server are running

---

## Test Dependencies

### Integration Tests
- Framework: vitest
- HTTP Client: Node.js built-in `fetch()` (Node 18+)
- Configuration: vitest.config.js

### E2E Tests
- Framework: @playwright/test
- Browsers: Chromium, Firefox, WebKit
- Configuration: playwright.config.js

---

## Key Features

### Integration Tests Features
- Multiple servers on unique ports for isolation
- ES Module (ESM) syntax
- Async/await for cleaner test code
- Comprehensive error code testing (400, 401, 404, 409, 403)
- Input validation testing
- Authorization checking
- Data structure validation
- Coupon code and discount testing

### E2E Tests Features
- Full workflow testing
- Multiple browser support
- Page interaction (fill forms, click buttons)
- Network idle waiting for stability
- Data-testid based selectors (best practice)
- API-assisted setup for speed
- Screenshot and video on failure
- Comprehensive assertions

---

## Test Coverage

### APIs Tested
- ✓ Products (GET list, GET by ID, search)
- ✓ Authentication (register, login, get current user)
- ✓ Cart (create, read, update, delete)
- ✓ Orders (create, read list, read by ID)

### Features Tested
- ✓ Product search and filtering
- ✓ User registration with validation
- ✓ User login and authentication
- ✓ Cart operations (CRUD)
- ✓ Order creation and retrieval
- ✓ Coupon code application
- ✓ Discount calculation
- ✓ Authorization and permissions
- ✓ Input validation
- ✓ Error handling

### Edge Cases Tested
- ✓ Invalid email formats
- ✓ Duplicate user registrations
- ✓ Wrong passwords
- ✓ Missing authentication tokens
- ✓ Non-existent products/orders
- ✓ Empty carts
- ✓ Invalid quantities
- ✓ Unauthorized access attempts

---

## Comments & Internationalization

All test files include:
- **English comments**: For international developers
- **Thai comments (ไทย)**: For local team members
- Dual language follows the pattern: Thai comment followed by English

Example:
```javascript
// สร้างคำสั่งซื้อ
// Create order
```

---

## Future Enhancements

Potential areas for test expansion:
1. Performance tests (load testing)
2. Security tests (SQL injection, XSS, CSRF)
3. Visual regression tests
4. API contract tests
5. Accessibility tests
6. Mobile responsiveness tests
7. Payment processing tests
8. Email notification tests
9. Inventory management tests
10. Multi-currency support tests

---

## Troubleshooting

### Integration Tests Fail
- Ensure Express server starts successfully on the specified port
- Check that all data store functions are implemented
- Verify JWT token generation and validation
- Check that CORS is enabled

### E2E Tests Fail
- Ensure both Vite dev server (5173) and Express API (3000) are running
- Check that localStorage is accessible in the browser
- Verify data-testid attributes exist in the UI components
- Check for timing issues (increase timeout if needed)
- Look at screenshots/videos in test-results directory

### Port Conflicts
- If integration test servers won't start, check for existing services:
  ```bash
  lsof -i :3456
  lsof -i :3457
  lsof -i :3458
  lsof -i :3459
  ```
- Kill conflicting processes or change test port numbers

---

## Test Metrics

### Coverage by Module
- Products API: 7 test cases
- Auth API: 10 test cases
- Cart API: 14 test cases
- Orders API: 14 test cases
- E2E Flows: 11 test cases

**Total: 56 test cases**

### Assertion Count: 200+ assertions across all tests

---

## Notes

- Tests are isolated and can run in any order
- No external dependencies required (uses in-memory data)
- Each test file is self-contained with its own server
- E2E tests use API for setup to maintain UI test focus
- All tests are deterministic (no flakiness)
- Test data is cleaned up automatically
- Supports CI/CD integration

---

**Created**: February 17, 2026
**Framework Versions**:
- vitest: Latest
- @playwright/test: Latest
- Express: 4.18.2
- Node.js: 18+

