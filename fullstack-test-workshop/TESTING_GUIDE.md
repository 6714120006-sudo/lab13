# E-Commerce Frontend - Testing Guide

## Overview

This Vue 3 e-commerce application is fully instrumented with `data-testid` attributes for comprehensive E2E testing. All interactive elements and key UI components have unique test selectors.

## Project Files

**Location:** `/sessions/bold-beautiful-cori/mnt/WEB-TESTING/fullstack-test-workshop/`

### Created Files
- `index.html` - Vite entry point
- `src/main.js` - Vue app initialization (4 lines)
- `src/api/index.js` - API client module (168 lines)
  - 10 async functions for API communication
  - All functions use fetch with proper error handling
  - Auth token automatically included in headers
  
- `src/composables/useAuth.js` - Auth state (53 lines)
  - Reactive user and token state
  - localStorage persistence
  - Login, register, logout functions
  
- `src/composables/useCart.js` - Cart state (93 lines)
  - Items array, computed total
  - CRUD operations for cart items
  - Checkout functionality
  
- `src/composables/useProducts.js` - Products state (47 lines)
  - Products list with search
  - Loading state management
  
- `src/App.vue` - Main component (1030 lines)
  - 4 functional tabs
  - Complete UI with 22 data-testid selectors
  - Scoped styling
  - Toast notifications

## Test Selectors Reference

### Products Tab

```javascript
// Search for products
await page.fill('[data-testid="search-input"]', 'laptop')
await page.click('[data-testid="tab-products"]')

// Product cards (dynamic by product ID)
const product = await page.locator('[data-testid="product-123"]')

// Add to cart (dynamic by product ID)
await page.click('[data-testid="add-to-cart-123"]')
```

### Cart Tab

```javascript
// Navigate to cart
await page.click('[data-testid="tab-cart"]')

// Cart items (dynamic by product ID)
const cartItem = await page.locator('[data-testid="cart-item-123"]')

// Quantity controls are within cart items
const quantityInput = await cartItem.locator('input[type="number"]')

// Cart total
const total = await page.locator('[data-testid="cart-total"]')
expect(total).toContainText('$')

// Coupon code
await page.fill('[data-testid="coupon-input"]', 'SAVE10')

// Checkout button
await page.click('[data-testid="checkout-btn"]')
```

### Orders Tab

```javascript
// Navigate to orders (requires login)
await page.click('[data-testid="tab-orders"]')

// Order cards (dynamic by order ID)
const order = await page.locator('[data-testid="order-456"]')
```

### Authentication Tab

```javascript
// Navigate to auth
await page.click('[data-testid="tab-auth"]')

// Login
await page.fill('[data-testid="login-email"]', 'user@example.com')
await page.fill('[data-testid="login-password"]', 'password123')
await page.click('[data-testid="login-btn"]')

// Register
await page.fill('[data-testid="register-name"]', 'John Doe')
await page.fill('[data-testid="register-email"]', 'john@example.com')
await page.fill('[data-testid="register-password"]', 'password123')
await page.click('[data-testid="register-btn"]')

// Logout (when logged in)
await page.click('[data-testid="logout-btn"]')

// Check user name display
const userName = await page.locator('[data-testid="user-name"]')
expect(userName).toContainText('John Doe')
```

### Notifications

```javascript
// Toast notifications appear on actions
const toast = await page.locator('[data-testid="toast"]')
await expect(toast).toContainText('Added to cart')
```

## Example Test Scenarios

### Scenario 1: Complete Purchase Flow

```javascript
import { test, expect } from '@playwright/test'

test('user can add product to cart and checkout', async ({ page }) => {
  await page.goto('http://localhost:5173')
  
  // Wait for products to load
  await page.waitForSelector('[data-testid="product-1"]')
  
  // Add item to cart
  await page.click('[data-testid="add-to-cart-1"]')
  
  // Check toast notification
  const toast = page.locator('[data-testid="toast"]')
  await expect(toast).toContainText('Added to cart')
  
  // Go to cart
  await page.click('[data-testid="tab-cart"]')
  
  // Verify item in cart
  const cartItem = page.locator('[data-testid="cart-item-1"]')
  await expect(cartItem).toBeVisible()
  
  // Check total exists
  const total = page.locator('[data-testid="cart-total"]')
  await expect(total).toContainText('$')
  
  // Checkout
  await page.click('[data-testid="checkout-btn"]')
  
  // Should show success or redirect
  await page.waitForNavigation()
})
```

### Scenario 2: User Registration and Login

```javascript
test('user can register and view profile', async ({ page }) => {
  await page.goto('http://localhost:5173')
  
  // Go to auth tab
  await page.click('[data-testid="tab-auth"]')
  
  // Register
  await page.fill('[data-testid="register-name"]', 'Test User')
  await page.fill('[data-testid="register-email"]', 'test@example.com')
  await page.fill('[data-testid="register-password"]', 'testpass123')
  await page.click('[data-testid="register-btn"]')
  
  // Check user name is displayed
  const userName = page.locator('[data-testid="user-name"]')
  await expect(userName).toContainText('Test User')
  
  // Logout
  await page.click('[data-testid="logout-btn"]')
  
  // Login again
  await page.click('[data-testid="tab-auth"]')
  await page.fill('[data-testid="login-email"]', 'test@example.com')
  await page.fill('[data-testid="login-password"]', 'testpass123')
  await page.click('[data-testid="login-btn"]')
  
  // Check logged in state
  await expect(userName).toContainText('Test User')
})
```

### Scenario 3: Product Search

```javascript
test('user can search for products', async ({ page }) => {
  await page.goto('http://localhost:5173')
  
  // Search for product
  await page.fill('[data-testid="search-input"]', 'laptop')
  await page.click('button:has-text("Search")')
  
  // Products should load
  await page.waitForSelector('[data-testid^="product-"]')
  
  // Verify at least one product exists
  const products = page.locator('[data-testid^="product-"]')
  const count = await products.count()
  expect(count).toBeGreaterThan(0)
})
```

### Scenario 4: Cart Quantity Management

```javascript
test('user can modify cart item quantities', async ({ page }) => {
  await page.goto('http://localhost:5173')
  
  // Add item to cart
  await page.click('[data-testid="add-to-cart-1"]')
  
  // Go to cart
  await page.click('[data-testid="tab-cart"]')
  
  // Find cart item
  const cartItem = page.locator('[data-testid="cart-item-1"]')
  
  // Get quantity button (+)
  const plusButton = cartItem.locator('button:has-text("+")')
  
  // Increase quantity
  await plusButton.click()
  
  // Verify quantity increased
  const quantityDisplay = cartItem.locator('.quantity-display')
  await expect(quantityDisplay).toContainText('2')
})
```

## API Expectations

The frontend connects to `http://localhost:3000/api` and expects:

### Auth Endpoints
- `POST /api/auth/login` 
  - Body: `{ email, password }`
  - Response: `{ token, user: { id, name, email } }`

- `POST /api/auth/register`
  - Body: `{ name, email, password }`
  - Response: `{ token, user: { id, name, email } }`

### Products Endpoints
- `GET /api/products`
  - Response: `{ products: [...] }` or array
  
- `GET /api/products?search=query`
  - Response: products matching search

### Cart Endpoints
- `GET /api/cart`
  - Response: `{ items: [...] }`
  
- `POST /api/cart/items`
  - Body: `{ productId, quantity }`
  - Response: `{ items: [...] }`

### Checkout
- `POST /api/checkout`
  - Body: `{ couponCode? }`
  - Response: `{ orderId, ... }`

### Orders
- `GET /api/orders`
  - Response: `{ orders: [...] }` or array

## Running Tests

### With Playwright

```bash
# Install Playwright
npm install -D @playwright/test

# Run tests
npx playwright test

# Run in headed mode
npx playwright test --headed

# Run single test
npx playwright test tests/purchase.spec.js
```

### With Cypress

```bash
# Install Cypress
npm install -D cypress

# Run Cypress
npx cypress open

# Run in headless mode
npx cypress run
```

## Test ID Summary

**Total Test Selectors:** 22 unique data-testid attributes

| Category | Count | Selectors |
|----------|-------|-----------|
| Tabs | 4 | tab-products, tab-cart, tab-orders, tab-auth |
| Products | 3 | search-input, product-{id}, add-to-cart-{id} |
| Cart | 4 | cart-item-{id}, cart-total, coupon-input, checkout-btn |
| Auth | 8 | login-email, login-password, login-btn, register-name, register-email, register-password, register-btn, logout-btn |
| User Info | 1 | user-name |
| Orders | 1 | order-{id} |
| Notifications | 1 | toast |

## Debugging Tips

1. **Inspect Elements:** All interactive elements have `data-testid` for easy inspection
2. **Console Errors:** Check browser console for API errors
3. **Network Tab:** Monitor API calls at `http://localhost:3000/api`
4. **Storage:** Auth token stored in localStorage under key `authToken`
5. **Component State:** Vue DevTools can inspect reactive state

## Notes

- App initializes with empty product list
- Cart loads automatically when logged in
- Orders tab requires authentication
- All form validations are HTML5 standard
- Toast notifications auto-dismiss after 3 seconds
- API token stored in localStorage persists between sessions

