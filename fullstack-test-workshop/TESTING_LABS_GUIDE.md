# Fullstack Test Workshop - Testing Labs Guide

Complete testing curriculum with **34 exercises** and **50+ TDD tests** covering unit, integration, and E2E testing patterns.

## 📊 Overview

- **Total Lines of Code**: 2,930 lines of test templates and exercises
- **Exercises**: 3 comprehensive lab files (34 test scenarios)
- **TDD Labs**: 4 feature implementation labs (50+ test cases)
- **Framework**: Vitest (ESM module format)
- **Languages**: English & Thai comments

---

## 📚 Exercise Labs (tests/exercises/)

### Exercise 1: Unit Tests - Validator Functions
**File**: `/tests/exercises/exercise-01.test.js` (303 lines)

Learn to write unit tests for pure functions with 34 test scenarios covering:

#### Part 1: Email Validation (6 tests)
- Standard email format
- Subdomain support (test@mail.example.com)
- Plus sign support (user+tag@example.com)
- Edge cases (null, undefined, empty, spaces)
- Missing @ symbol

#### Part 2: Password Validation (5 tests)
- Minimum 6 characters
- Different lengths (5, 6, 7 chars)
- Type validation (string only)
- Edge cases (empty, null, number input)

#### Part 3: Name Validation (5 tests)
- Range validation (2-50 characters)
- Boundary testing (1, 2, 50, 51 chars)
- Valid/invalid inputs

#### Part 4: Calculate Total (6 tests)
- Multiple items calculation
- Decimal prices
- Many items (10+)
- Zero quantity handling
- Empty array
- Single item

#### Part 5: Format Currency (5 tests)
- Baht symbol (฿)
- Small amounts
- Large amounts with comma separator
- Decimal rounding
- Zero amount

#### Part 6-8: Additional Validators (7 tests)
- Quantity validation
- Product ID validation
- Sanitize input (HTML escape)

**Learning Outcomes**:
- Write comprehensive test cases
- Test boundary conditions
- Test error cases
- Understand expect() matchers

---

### Exercise 2: Integration Tests - API Endpoints
**File**: `/tests/exercises/exercise-02.test.js` (328 lines)

Test complete API endpoints with 27 integration test scenarios:

#### Part 1: Products API (5 tests)
```javascript
GET /api/products              // Get all products
GET /api/products?q=Laptop     // Search with query
GET /api/products/1            // Get by ID
```
- Search with special characters
- Empty results handling
- Non-existent products (404)

#### Part 2: Cart API (6 tests)
```javascript
POST /api/cart/add             // Add to cart
GET /api/cart/:userId          // Get cart
POST /api/cart/remove          // Remove item
POST /api/cart/clear           // Clear cart
```
- Invalid product IDs
- Zero quantity validation
- Multiple operations

#### Part 3: Orders API (5 tests)
```javascript
POST /api/orders/create        // Create order
GET /api/orders/:userId        // Get user orders
GET /api/orders/:orderId       // Get order details
```
- Coupon code SAVE20 (20% discount)
- Invalid coupons
- Empty cart rejection

#### Part 4: Auth API (6 tests)
```javascript
POST /api/auth/register        // Register user
POST /api/auth/login           // Login
```
- Email validation
- Password strength
- Name length requirements
- Correct/wrong credentials

#### Part 5-6: Pagination & Error Handling (5 tests)
```javascript
GET /api/products?page=1&limit=2   // Pagination
GET /health                         // Health check
GET /api/unknown-route              // 404 errors
```

**Server Setup**:
- Listens on port 3470
- Uses beforeAll/afterAll hooks
- Async/await for HTTP requests

**Learning Outcomes**:
- HTTP request/response testing
- API endpoint validation
- Server lifecycle management
- Error handling patterns

---

### Exercise 3: E2E Test Planning
**File**: `/tests/exercises/exercise-03.test.js` (458 lines)

Plan and describe E2E test scenarios (25 pseudo-code tests):

#### Part 1: Auth Workflows
- User registration flow
- Login with valid/invalid credentials
- Logout functionality

#### Part 2: Search & Filter
- Real-time search filtering
- Special character handling
- No results messaging
- Category filtering

#### Part 3: Shopping Cart
- Add product to cart
- Update quantity
- Remove product
- Clear cart
- Proceed to checkout

#### Part 4: Checkout & Discounts
- Apply coupon code (SAVE20)
- Invalid coupon handling
- Complete order placement
- Order history tracking

#### Part 5: Complete User Journey
- End-to-end purchase flow:
  - Register → Browse → Search → Add to cart → Checkout → Place order
- Continue shopping after order
- Guest checkout flow

#### Part 6: Error & Edge Cases
- Out of stock handling
- Product unavailable during checkout
- Cart persistence on refresh
- Browser back button behavior
- Slow network/timeout handling

#### Part 7: Accessibility
- Keyboard navigation
- Screen reader compatibility
- Form label associations

**Page Selectors Provided**:
```javascript
// Over 40 data-testid selectors for:
[data-testid="search-input"]
[data-testid="product-card"]
[data-testid="add-to-cart"]
[data-testid="cart-total"]
[data-testid="checkout-form"]
[data-testid="coupon-input"]
// ... and more
```

**Learning Outcomes**:
- E2E test planning methodology
- User workflow documentation
- Selector strategy
- Real-world scenario coverage

---

## 🎯 TDD Labs (tests/tdd/)

### TDD 1: Wishlist Feature
**File**: `/tests/tdd/tdd-01-wishlist.test.js` (320 lines)

Implement wishlist functions that users can use to save favorite products.

#### Functions to Implement:
```javascript
addToWishlist(userId, productId)       // Add product
getWishlist(userId)                    // Get all products
removeFromWishlist(userId, productId)  // Remove product
isInWishlist(userId, productId)        // Check existence
clearWishlist(userId)                  // Clear all
```

#### 10 Test Cases:
1. Add product to wishlist
2. No duplicate products
3. Get all wishlist products
4. Remove product from wishlist
5. Check if product in wishlist
6. Empty wishlist for new user
7. Remove non-existent product gracefully
8. Clear entire wishlist
9. Multiple users independent wishlists
10. Validate product ID

#### Business Rules:
- No duplicate products in wishlist
- One product per entry
- Each user has independent wishlist
- Validate product IDs

#### Data Structure:
```javascript
let wishlists = {
  'user-1': [1, 2, 3],
  'user-2': [5, 6]
}
```

---

### TDD 2: Product Review Feature
**File**: `/tests/tdd/tdd-02-review.test.js` (436 lines)

Implement product review system allowing users to rate and comment on products.

#### Functions to Implement:
```javascript
addReview(productId, userId, rating, comment)    // Add review
getReviews(productId)                             // Get all reviews
getAverageRating(productId)                       // Calculate average
removeReview(reviewId)                            // Delete review
getUserReview(productId, userId)                  // Get user's review
```

#### 12+ Test Cases:
1. Add review to product
2. Validate rating (1-5)
3. Validate comment length (≤500 chars)
4. Get all reviews for product
5. One review per user per product (update if exists)
6. Calculate average rating
7. Handle decimal ratings
8. Remove review by ID
9. Get specific user review
10. Keep reviews separate by product
11. HTML sanitization
12. Rating must be integer

#### Business Rules:
- Rating: 1-5 (integer only)
- Comment: max 500 characters
- One review per user per product
- Average rating rounded to 1 decimal
- HTML sanitized from comments
- Reviews timestamped

#### Data Structure:
```javascript
let reviews = [
  {
    id: 1,
    productId: 1,
    userId: 'user-1',
    rating: 5,
    comment: 'Great!',
    createdAt: timestamp
  }
]
```

---

### TDD 3: Advanced Discount Rules Engine
**File**: `/tests/tdd/tdd-03-discount.test.js` (518 lines)

Implement complex discount system supporting multiple rule types.

#### Function to Implement:
```javascript
applyDiscount(cart, discountRules)
  // Returns: { subtotal, discount, total, appliedRules }
```

#### Discount Types:
```javascript
// PERCENTAGE: 10% off
{ type: 'percentage', value: 10 }

// FIXED: 500 บาท off
{ type: 'fixed', value: 500 }

// MINIMUM: Only if purchase ≥ 1000
{ type: 'minimum', amount: 1000 }

// BOGO: Buy 2 get 1 free
{
  type: 'bogo',
  productId: 2,
  buyQty: 2,
  freeQty: 1
}
```

#### 12+ Test Cases:
1. No discount applied
2. Percentage discount (10%)
3. Percentage discount (20%)
4. Fixed amount discount
5. Minimum purchase requirement
6. Buy 2 Get 1 Free (BOGO)
7. BOGO with insufficient quantity
8. BOGO multiple times
9. Stack multiple discount rules
10. Combine percentage and BOGO
11. Discount can't exceed total
12. Percentage validation (0-100%)
13. Negative percentage rejection
14. Empty cart handling
15. Unknown rule type handling
16. Complex real-world scenario

#### Business Rules:
- Multiple rules can stack
- BOGO counts specific product quantity
- Discount capped at subtotal
- Percentage: 0-100%
- Can't have negative discount
- Each rule type validated

#### Example Calculation:
```javascript
cart = { items: [
  { productId: 1, price: 35000, quantity: 1 },
  { productId: 2, price: 590, quantity: 2 }
]}
subtotal = 36180

rules = [
  { type: 'bogo', productId: 2, buyQty: 2, freeQty: 1 },
  { type: 'percentage', value: 10 }
]
// BOGO: 1 free item = 590
// Then 10% off: (36180 - 590) * 0.1 = 3559
// Total discount ≈ 4149
```

---

### TDD 4: Inventory Management System
**File**: `/tests/tdd/tdd-04-inventory.test.js` (567 lines)

Implement complete stock/inventory tracking system.

#### Functions to Implement:
```javascript
checkStock(productId, quantity)        // Check if available
reserveStock(productId, quantity)      // Hold for order
releaseStock(productId, quantity)      // Cancel reservation
decreaseStock(productId, quantity)     // Finalize sale
increaseStock(productId, quantity)     // Restock
getStockInfo(productId)                // Get full info
```

#### 13+ Test Cases:
1. Check stock availability
2. Insufficient stock detection
3. Exact amount availability
4. Zero quantity requests
5. Reserve stock
6. Reserve with insufficient stock
7. Partial reserve
8. Release reserved stock
9. Release more than reserved
10. Partial release
11. Decrease stock on sale
12. Increase stock on restock
13. Reserve → decrease workflow (successful order)
14. Reserve → release workflow (cancelled order)
15. Multiple products independent tracking
16. Stock balance consistency
17. Negative stock prevention
18. Zero quantity operations
19. Negative quantity rejection
20. Large quantity operations
21. Complex real-world scenario

#### Stock Structure:
```javascript
let inventory = {
  1: {
    available: 10,   // Can be sold
    reserved: 2,     // Hold for orders
    sold: 3,         // Finalized sales
    total: 15        // available + reserved + sold
  }
}
```

#### Workflow Example:
```javascript
// Initial: 50 available
checkStock(1, 10)          // true
reserveStock(1, 10)        // available: 40, reserved: 10
decreaseStock(1, 10)       // available: 40, sold: 10, reserved: 0
releaseStock(1, 10)        // ERROR: only reserved (0)

// Alternative: cancelled order
reserveStock(1, 10)        // reserved: 10
releaseStock(1, 10)        // available: 50, reserved: 0
```

#### Business Rules:
- available = total - reserved - sold
- Never negative inventory
- Reserve before selling
- Release returns to available
- Track sold separately
- Maintain balance invariant

---

## 🎓 How to Use These Labs

### For Students:

#### Exercise Labs:
1. Open exercise file (e.g., `exercise-01.test.js`)
2. Read example test (marked with ✅)
3. Fill in TODO tests with your own code
4. Run with: `npm test tests/exercises/exercise-01.test.js`
5. All tests should pass

#### TDD Labs:
1. Open TDD file (e.g., `tdd-01-wishlist.test.js`)
2. Read test descriptions (commented out)
3. Uncomment import statements when ready to implement
4. Run tests - they'll all FAIL initially ❌
5. Implement functions in `server/data/store.js` one at a time
6. Run tests after each implementation
7. Tests should gradually turn ✅ GREEN
8. Refactor code when all tests pass

### For Instructors:

- **Exercise Labs**: Students learn patterns by studying examples and writing similar tests
- **TDD Labs**: Students learn TDD methodology by implementing features to pass tests
- **Mix of Thai & English**: Accessible to Thai-speaking students with English comments

---

## 🔧 Test Execution

### Run All Tests:
```bash
npm test
```

### Run Specific Lab:
```bash
npm test tests/exercises/exercise-01.test.js
npm test tests/tdd/tdd-01-wishlist.test.js
```

### Run with Coverage:
```bash
npm test -- --coverage
```

### Watch Mode:
```bash
npm test -- --watch
```

---

## 📋 Summary Table

| Lab | Type | Tests | Focus | Lines |
|-----|------|-------|-------|-------|
| Exercise 1 | Unit | 34 | Validators | 303 |
| Exercise 2 | Integration | 27 | API Endpoints | 328 |
| Exercise 3 | E2E | 25 | User Workflows | 458 |
| TDD 1 | Feature | 10 | Wishlist | 320 |
| TDD 2 | Feature | 12+ | Reviews | 436 |
| TDD 3 | Feature | 15+ | Discounts | 518 |
| TDD 4 | Feature | 20+ | Inventory | 567 |
| **Total** | **All** | **50+** | **Complete** | **2,930** |

---

## 📦 Source Files Reference

### validators.js (tested in Exercise 1)
- `isValidEmail()` - Email format validation
- `isValidPassword()` - Password strength
- `isValidName()` - Name length
- `isValidQuantity()` - Positive integer
- `isValidProductId()` - Product ID
- `calculateTotal()` - Sum cart items
- `formatCurrency()` - Thai baht formatting
- `sanitizeInput()` - HTML escape

### helpers.js (tested in TDD labs)
- `generateOrderId()` - Order ID format
- `calculateDiscount()` - Coupon processing
- `generateToken()` - JWT creation
- `verifyToken()` - JWT verification
- `hashPassword()` - Password hashing
- `comparePassword()` - Password matching
- `paginate()` - Array pagination

### store.js (main testing focus)
Existing:
- `getProducts()` / `searchProducts()` / `getProductById()`
- `createUser()` / `findUserById()` / `findUserByEmail()`
- `getCart()` / `addToCart()` / `updateCartItem()` / `removeFromCart()` / `clearCart()`
- `createOrder()` / `getOrdersByUser()` / `getOrderById()`

To Implement (TDD labs):
- `addToWishlist()` / `getWishlist()` / `removeFromWishlist()` / `isInWishlist()` / `clearWishlist()`
- `addReview()` / `getReviews()` / `getAverageRating()` / `removeReview()` / `getUserReview()`
- `applyDiscount()`
- `checkStock()` / `reserveStock()` / `releaseStock()` / `decreaseStock()` / `increaseStock()` / `getStockInfo()`

### index.js (tested in Exercise 2)
- Express app with routes
- CORS and JSON middleware
- Health check endpoint
- Error handling

---

## 💡 Tips for Success

### Exercise Labs:
- Study the ✅ example first
- Understand the pattern
- Write similar tests for TODO items
- Use `expect()` matchers confidently
- Test edge cases and errors

### TDD Labs:
- Read all tests before implementing
- Implement one function at a time
- Run tests after each change
- Watch tests go from RED → GREEN
- Refactor with confidence (tests verify correctness)

### Best Practices:
- Keep tests focused (one assertion per test when possible)
- Use descriptive test names
- Comment complex test logic
- Test boundary conditions
- Test error cases
- Use beforeEach for setup/cleanup

---

## 🚀 Next Steps

1. **Master Exercise Labs**: Complete all 3 exercise files
2. **Learn TDD**: Complete TDD labs in order
3. **Implement Features**: Write store.js functions using TDD
4. **Real Project**: Apply patterns to actual project
5. **Advanced**: Write E2E tests with Playwright/Cypress

---

## 📚 Additional Resources

- **Vitest Documentation**: https://vitest.dev
- **Testing Best Practices**: Test one thing per test
- **TDD Cycle**: Red → Green → Refactor
- **E2E Tools**: Playwright, Cypress, Puppeteer

---

**Created**: February 2025
**Framework**: Vitest + ESM
**Language**: JavaScript (Thai & English comments)
**Status**: Ready for students
