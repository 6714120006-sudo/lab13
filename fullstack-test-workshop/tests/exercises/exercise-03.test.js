// ==========================================
// แบบฝึกหัด Lab 3: E2E Test Planning
// Exercise Lab 3: Plan and Write E2E Tests
// ==========================================
//
// คำสั่ง: เขียน E2E test scenarios ที่ test ฟีเจอร์ user-facing
// Instructions: Write E2E tests that simulate real user workflows
//
// 💡 สิ่งที่สำคัญ:
// - E2E test ทำการ test entire workflow (เช่น user register → add to cart → checkout)
// - ใช้ selector ที่เหมาะสม เพื่อ find elements
// - test ทั้งหมดการดำเนินการของ user
// - ตรวจสอบ UI changes และ navigation
//
// 🎯 เป้าหมาย:
// - เข้าใจวิธีการ write E2E test
// - test real user scenarios
// - test page navigation
// - test form submission
//
// 📝 หมายเหตุ:
// Lab นี้เป็น vitest (unit test framework) ดังนั้น tests จะ
// เป็น pseudo-code/placeholder ที่อธิบายว่า E2E test ควรทำอะไร
// ในจริง ๆ E2E test จะใช้ tool เช่น Playwright, Cypress หรือ Puppeteer
//
// ถ้าจะ implement จริง ให้เปลี่ยน framework ไปเป็น Playwright หรือ Cypress

import { describe, it, expect } from 'vitest'

// 📌 Page Selectors สำหรับใช้ใน E2E test
const SELECTORS = {
  // Header & Navigation
  headerLogo: '[data-testid="header-logo"]',
  navLinks: '[data-testid="nav-link"]',
  searchInput: '[data-testid="search-input"]',
  cartIcon: '[data-testid="cart-icon"]',
  accountButton: '[data-testid="account-button"]',

  // Product Listing
  productCard: '[data-testid="product-card"]',
  productName: '[data-testid="product-name"]',
  productPrice: '[data-testid="product-price"]',
  addToCartBtn: '[data-testid="add-to-cart"]',
  productImage: '[data-testid="product-image"]',

  // Search
  searchForm: '[data-testid="search-form"]',
  searchButton: '[data-testid="search-button"]',
  filterDropdown: '[data-testid="filter-dropdown"]',
  noResultsMsg: '[data-testid="no-results"]',

  // Cart
  cartPage: '[data-testid="cart-page"]',
  cartItem: '[data-testid="cart-item"]',
  quantityInput: '[data-testid="quantity-input"]',
  removeBtn: '[data-testid="remove-item"]',
  cartTotal: '[data-testid="cart-total"]',
  checkoutBtn: '[data-testid="checkout-button"]',

  // Checkout & Order
  checkoutForm: '[data-testid="checkout-form"]',
  couponInput: '[data-testid="coupon-input"]',
  applyCouponBtn: '[data-testid="apply-coupon"]',
  discountAmount: '[data-testid="discount-amount"]',
  orderTotal: '[data-testid="order-total"]',
  placeOrderBtn: '[data-testid="place-order-button"]',
  orderSuccess: '[data-testid="order-success"]',
  orderNumber: '[data-testid="order-number"]',

  // Auth
  loginLink: '[data-testid="login-link"]',
  registerLink: '[data-testid="register-link"]',
  emailInput: '[data-testid="email-input"]',
  passwordInput: '[data-testid="password-input"]',
  nameInput: '[data-testid="name-input"]',
  submitBtn: '[data-testid="submit-button"]',
  logoutBtn: '[data-testid="logout-button"]',
  authError: '[data-testid="auth-error"]'
}

// ============================================
// PART 1: User Registration & Login Workflows
// ============================================
describe('Exercise 3.1: Auth Workflows', () => {
  // TODO 1: Test registration flow
  it('should complete user registration workflow', async () => {
    // 📋 Test Steps:
    // 1. Navigate to /register page
    // 2. Fill in email input (SELECTORS.emailInput) with "test@example.com"
    // 3. Fill in password input (SELECTORS.passwordInput) with "password123"
    // 4. Fill in name input (SELECTORS.nameInput) with "John Doe"
    // 5. Click submit button (SELECTORS.submitBtn)
    // 6. Wait for page to navigate to /dashboard or home page
    // 7. Verify success message appears
    //
    // ✏️ Hints:
    // - Use page.fill(selector, value) to fill inputs
    // - Use page.click(selector) to click buttons
    // - Use page.waitForNavigation() to wait for page changes
    // - Use page.textContent(selector) to get text
  })

  // TODO 2: Test login with valid credentials
  it('should complete login with valid credentials', async () => {
    // 📋 Test Steps:
    // 1. Navigate to /login page
    // 2. Fill in email with registered email
    // 3. Fill in password with correct password
    // 4. Click submit
    // 5. Wait for redirect to dashboard
    // 6. Verify user is logged in (e.g., "Logout" button appears)
    //
    // ✏️ Tips: Check SELECTORS.logoutBtn appears after login
  })

  // TODO 3: Test login with invalid password
  it('should show error for invalid password', async () => {
    // 📋 Test Steps:
    // 1. Navigate to /login
    // 2. Fill in email
    // 3. Fill in password with WRONG password
    // 4. Click submit
    // 5. Verify error message appears (SELECTORS.authError)
    // 6. Verify still on /login page (not redirected)
    //
    // ✏️ Tips: Check that error message is visible
  })

  // TODO 4: Test logout workflow
  it('should logout user successfully', async () => {
    // 📋 Test Steps:
    // 1. Login user first
    // 2. Click logout button (SELECTORS.logoutBtn)
    // 3. Wait for redirect to home/login page
    // 4. Verify login link (SELECTORS.loginLink) is visible
    // 5. Verify logout button is gone
  })
})

// ============================================
// PART 2: Product Search & Filter Workflows
// ============================================
describe('Exercise 3.2: Search & Filter Workflows', () => {
  // TODO 5: Test product search in real-time
  it('should filter products as user types in search', async () => {
    // 📋 Test Steps:
    // 1. Navigate to home page
    // 2. Find search input (SELECTORS.searchInput)
    // 3. Type "Laptop" into search input
    // 4. Wait for results to filter (debounce ~300ms)
    // 5. Verify product cards shown contain "Laptop" in name
    // 6. Verify other products are hidden
    //
    // ✏️ Tips:
    // - Use page.waitForFunction() to wait for DOM changes
    // - Check page.locator(SELECTORS.productName) count
  })

  // TODO 6: Test search with special characters
  it('should handle search with special characters', async () => {
    // 📋 Test Steps:
    // 1. Search for "Mouse & Keyboard" or similar
    // 2. Verify search handles special chars correctly
    // 3. Results should be properly escaped/handled
    //
    // ✏️ Tips: Test with: &, @, #, %, $, etc.
  })

  // TODO 7: Test search with no results
  it('should show "no results" message when search has no matches', async () => {
    // 📋 Test Steps:
    // 1. Search for non-existent product "XYZABC123"
    // 2. Wait for search results
    // 3. Verify "No results found" message appears (SELECTORS.noResultsMsg)
    // 4. Verify product cards are hidden
  })

  // TODO 8: Test filter dropdown functionality
  it('should filter products using category filter', async () => {
    // 📋 Test Steps:
    // 1. Navigate to products page
    // 2. Click filter dropdown (SELECTORS.filterDropdown)
    // 3. Select a category (e.g., "Electronics")
    // 4. Verify only products in that category are shown
    // 5. Verify product count decreased
  })
})

// ============================================
// PART 3: Shopping Cart Workflows
// ============================================
describe('Exercise 3.3: Shopping Cart Workflows', () => {
  // TODO 9: Test add product to cart
  it('should add product to cart and update total', async () => {
    // 📋 Test Steps:
    // 1. Navigate to home page
    // 2. Click "Add to Cart" button on first product (SELECTORS.addToCartBtn)
    // 3. Verify cart icon shows updated count
    // 4. Navigate to cart page
    // 5. Verify product appears in cart
    // 6. Verify cart total is calculated correctly
    //
    // ✏️ Tips:
    // - Cart icon might show badge with count
    // - Use SELECTORS.cartTotal to verify price
  })

  // TODO 10: Test update quantity in cart
  it('should update product quantity in cart', async () => {
    // 📋 Test Steps:
    // 1. Add product to cart
    // 2. Go to cart page
    // 3. Find quantity input (SELECTORS.quantityInput)
    // 4. Change quantity from 1 to 3
    // 5. Verify cart total updates
    // 6. Verify price = productPrice * 3
  })

  // TODO 11: Test remove product from cart
  it('should remove product from cart', async () => {
    // 📋 Test Steps:
    // 1. Add 2 products to cart
    // 2. Go to cart page
    // 3. Click remove button on one product (SELECTORS.removeBtn)
    // 4. Verify product disappears from cart
    // 5. Verify cart total updates
    // 6. Verify only 1 product remains
  })

  // TODO 12: Test clear entire cart
  it('should clear all items from cart', async () => {
    // 📋 Test Steps:
    // 1. Add multiple products to cart
    // 2. Go to cart page
    // 3. Click "Clear Cart" or similar button
    // 4. Verify all items removed
    // 5. Verify empty cart message appears
    // 6. Verify cart total = 0
  })

  // TODO 13: Test proceed to checkout from cart
  it('should navigate to checkout when clicking checkout button', async () => {
    // 📋 Test Steps:
    // 1. Add product to cart
    // 2. Go to cart page
    // 3. Click checkout button (SELECTORS.checkoutBtn)
    // 4. Wait for navigation
    // 5. Verify on checkout page (SELECTORS.checkoutForm exists)
    // 6. Verify product info is pre-filled
  })
})

// ============================================
// PART 4: Checkout & Coupon Workflows
// ============================================
describe('Exercise 3.4: Checkout & Discount Workflows', () => {
  // TODO 14: Test apply coupon code
  it('should apply coupon code and update total', async () => {
    // 📋 Test Steps:
    // 1. Add product to cart and go to checkout
    // 2. Record initial total (SELECTORS.checkoutForm)
    // 3. Enter coupon code "SAVE20" (SELECTORS.couponInput)
    // 4. Click "Apply Coupon" button (SELECTORS.applyCouponBtn)
    // 5. Verify discount amount appears (SELECTORS.discountAmount)
    // 6. Verify new total = original - (original * 0.20)
    //
    // ✏️ Tips: SAVE20 = 20% discount
  })

  // TODO 15: Test invalid coupon code
  it('should show error for invalid coupon code', async () => {
    // 📋 Test Steps:
    // 1. On checkout page
    // 2. Enter invalid coupon "INVALID123"
    // 3. Click apply coupon
    // 4. Verify error message appears
    // 5. Verify discount is NOT applied
    // 6. Verify total unchanged
  })

  // TODO 16: Test complete order placement
  it('should complete order and show confirmation', async () => {
    // 📋 Test Steps:
    // 1. Add product to cart
    // 2. Go to checkout
    // 3. Fill in shipping address (if required)
    // 4. Click "Place Order" button (SELECTORS.placeOrderBtn)
    // 5. Wait for order processing
    // 6. Verify success page appears (SELECTORS.orderSuccess)
    // 7. Verify order number is displayed (SELECTORS.orderNumber)
    //
    // ✏️ Tips: Save order number for order tracking test
  })

  // TODO 17: Test view order history
  it('should show completed order in order history', async () => {
    // 📋 Test Steps:
    // 1. After placing order
    // 2. Navigate to "My Orders" or account page
    // 3. Verify order appears in list
    // 4. Verify order status shows "Pending" or "Processing"
    // 5. Click on order to view details
    // 6. Verify all order info matches (items, total, etc.)
  })
})

// ============================================
// PART 5: Complete User Journey Tests
// ============================================
describe('Exercise 3.5: Complete User Journey Workflows', () => {
  // TODO 18: Test complete purchase flow (Happy Path)
  it('should complete end-to-end purchase flow', async () => {
    // 📋 Complete User Journey:
    // Step 1: Registration (if new user)
    //   - Navigate to /register
    //   - Fill registration form
    //   - Submit and verify success
    //
    // Step 2: Browse Products
    //   - Navigate to home page
    //   - Search for "Laptop"
    //   - Verify filtered results
    //
    // Step 3: Add to Cart
    //   - Click "Add to Cart" on product
    //   - Verify cart updated
    //   - Add another product
    //
    // Step 4: View Cart
    //   - Click cart icon
    //   - Verify 2 items in cart
    //   - Verify total is correct
    //
    // Step 5: Checkout
    //   - Click checkout
    //   - Apply coupon "SAVE20"
    //   - Verify discount applied
    //
    // Step 6: Place Order
    //   - Click "Place Order"
    //   - Verify success page
    //   - Verify order number shown
    //
    // Step 7: Verify Order History
    //   - Navigate to orders page
    //   - Verify order appears
    //   - Verify order total = (price1 + price2) * 0.80
  })

  // TODO 19: Test user can continue shopping after order
  it('should allow user to continue shopping after order placement', async () => {
    // 📋 Test Steps:
    // 1. Complete order (from previous test)
    // 2. Click "Continue Shopping" or navigate home
    // 3. Verify cart is now EMPTY
    // 4. Verify user can search/browse products again
    // 5. Add new product to cart
    // 6. Verify new product can be ordered
  })

  // TODO 20: Test guest checkout (if supported)
  it('should allow guest checkout without account', async () => {
    // 📋 Test Steps:
    // 1. Navigate to home WITHOUT logging in
    // 2. Add product to cart
    // 3. Go to checkout
    // 4. Click "Guest Checkout" (if available)
    // 5. Fill in email and shipping info
    // 6. Complete order
    // 7. Verify order confirmation shown
    //
    // ✏️ Note: This depends on app implementation
  })
})

// ============================================
// PART 6: Error & Edge Case Workflows
// ============================================
describe('Exercise 3.6: Error & Edge Case Scenarios', () => {
  // TODO 21: Test out of stock product behavior
  it('should disable add to cart for out of stock items', async () => {
    // 📋 Test Steps:
    // 1. Find product that is out of stock
    // 2. Verify "Out of Stock" label appears
    // 3. Verify "Add to Cart" button is DISABLED or hidden
    // 4. Verify can't add to cart even if trying directly
    //
    // ✏️ Note: Requires mock data with out-of-stock items
  })

  // TODO 22: Test product removed during checkout
  it('should handle product becoming unavailable during checkout', async () => {
    // 📋 Test Steps:
    // 1. Add product to cart
    // 2. Go to checkout
    // 3. Product becomes out of stock (simulate)
    // 4. Try to place order
    // 5. Verify error message: "Product not available"
    // 6. Verify order NOT placed
  })

  // TODO 23: Test page refresh maintains cart
  it('should persist cart data after page refresh', async () => {
    // 📋 Test Steps:
    // 1. Add product to cart
    // 2. Refresh page (F5 or page.reload())
    // 3. Verify product still in cart
    // 4. Verify quantity unchanged
    // 5. Verify cart total correct
  })

  // TODO 24: Test browser back button behavior
  it('should handle browser back button in checkout flow', async () => {
    // 📋 Test Steps:
    // 1. Add product and go to checkout
    // 2. Click browser back button
    // 3. Verify back to cart page
    // 4. Verify cart items still there
    // 5. Verify totals unchanged
  })

  // TODO 25: Test slow network/timeout handling
  it('should show loading indicator during slow requests', async () => {
    // 📋 Test Steps:
    // 1. Simulate slow network (dev tools throttling)
    // 2. Add product to cart
    // 3. Verify loading spinner appears
    // 4. Wait for request to complete
    // 5. Verify product added successfully
  })
})

// ============================================
// PART 7: Accessibility Workflows
// ============================================
describe('Exercise 3.7: Accessibility Workflows', () => {
  // TODO 26: Test keyboard navigation in forms
  it('should support keyboard-only navigation in checkout form', async () => {
    // 📋 Test Steps:
    // 1. Navigate to checkout
    // 2. Use TAB key to navigate between form fields
    // 3. Verify focused element is highlighted
    // 4. Verify focus order is logical (left to right, top to bottom)
    // 5. Use ENTER to submit form
    // 6. Verify form submitted successfully
  })

  // TODO 27: Test screen reader compatibility
  it('should have proper labels for form inputs', async () => {
    // 📋 Test Steps:
    // 1. Navigate to registration form
    // 2. Verify each input has associated label
    // 3. Verify aria-label attributes present (if no label)
    // 4. Verify error messages have proper ARIA roles
    //
    // ✏️ Tips: Check with accessibility inspector tools
  })
})
