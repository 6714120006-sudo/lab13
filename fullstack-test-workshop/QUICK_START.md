# Quick Start Guide

## Running Tests

```bash
# All tests
npm test

# Exercise labs
npm test tests/exercises/

# TDD labs
npm test tests/tdd/

# Specific lab
npm test tests/exercises/exercise-01.test.js
npm test tests/tdd/tdd-01-wishlist.test.js

# Watch mode (rerun on changes)
npm test -- --watch

# With coverage
npm test -- --coverage
```

---

## Exercise Labs (34 tests)

### Exercise 1: Unit Tests
```
File: tests/exercises/exercise-01.test.js
Topics: Email, Password, Name, Calculate, Currency, Quantity, Product ID, Sanitize
Tests: 34 TODO tests
Time: 3 hours
```

**What to do**:
1. Open exercise-01.test.js
2. Find "TODO" comments
3. Write test code where it says "// Student code here"
4. Run: `npm test tests/exercises/exercise-01.test.js`
5. All 34 tests should PASS

### Exercise 2: Integration Tests
```
File: tests/exercises/exercise-02.test.js
Topics: Products, Cart, Orders, Auth, Pagination, Errors
Tests: 27 TODO tests
Time: 3 hours
```

**What to do**:
1. Open exercise-02.test.js
2. Server automatically starts on port 3470
3. Write fetch() tests for API endpoints
4. All 27 tests should PASS

### Exercise 3: E2E Planning
```
File: tests/exercises/exercise-03.test.js
Topics: User workflows, Search, Shopping, Checkout, Accessibility
Tests: 25 test descriptions
Time: 2 hours
```

**What to do**:
1. Read test descriptions
2. Understand what each test should do
3. Review page selectors provided
4. Optionally write implementation comments

---

## TDD Labs (58+ tests)

**TDD Cycle**: RED → GREEN → REFACTOR

### TDD 1: Wishlist Feature
```
File: tests/tdd/tdd-01-wishlist.test.js
Implement: addToWishlist(), getWishlist(), removeFromWishlist(), etc.
Tests: 10
Time: 3-4 hours
```

**What to do**:
1. Run tests: `npm test tests/tdd/tdd-01-wishlist.test.js`
2. ALL TESTS FAIL ❌ (expected - functions don't exist yet)
3. Uncomment imports at top
4. Implement functions in server/data/store.js
5. Run tests after each function - watch them turn GREEN ✅

### TDD 2: Review Feature
```
File: tests/tdd/tdd-02-review.test.js
Implement: addReview(), getReviews(), getAverageRating(), etc.
Tests: 12+
Time: 4 hours
Focus: Validation, averaging, HTML sanitization
```

### TDD 3: Discount Engine
```
File: tests/tdd/tdd-03-discount.test.js
Implement: applyDiscount()
Tests: 15+
Time: 5 hours
Focus: Complex calculations, multiple discount types, edge cases
```

### TDD 4: Inventory Management
```
File: tests/tdd/tdd-04-inventory.test.js
Implement: checkStock(), reserveStock(), releaseStock(), decreaseStock(), increaseStock(), getStockInfo()
Tests: 20+
Time: 5-6 hours
Focus: State consistency, business logic
```

---

## Success Checklist

### Exercise 1
- [ ] All 34 tests written
- [ ] All tests PASS ✅

### Exercise 2
- [ ] All 27 tests written
- [ ] Server starts automatically
- [ ] All tests PASS ✅

### Exercise 3
- [ ] Read all 25 test descriptions
- [ ] Understand workflows
- [ ] Study page selectors

### TDD 1: Wishlist
- [ ] Read all 10 tests
- [ ] Implement 5 functions
- [ ] All tests PASS ✅

### TDD 2: Reviews
- [ ] Read all 12+ tests
- [ ] Implement 5 functions
- [ ] All tests PASS ✅

### TDD 3: Discounts
- [ ] Read all 15+ tests
- [ ] Implement discount function
- [ ] All tests PASS ✅

### TDD 4: Inventory
- [ ] Read all 20+ tests
- [ ] Implement 6 functions
- [ ] All tests PASS ✅

---

## Learning Path

### Day 1: Exercises (8 hours)
- Exercise 1: Unit Tests (3h)
- Exercise 2: Integration Tests (3h)
- Exercise 3: E2E Planning (2h)

### Day 2: TDD Lab 1-2 (8 hours)
- TDD 1: Wishlist (4h)
- TDD 2: Reviews (4h)

### Day 3: TDD Lab 3-4 (8 hours)
- TDD 3: Discounts (4h)
- TDD 4: Inventory (4h)

**Total: 24 hours** (or adjust to your schedule)

---

## Documentation

- **TESTING_LABS_GUIDE.md**: Complete overview of all labs
- **INSTRUCTOR_GUIDE.md**: How to teach these labs
- **CREATED_TEST_SUMMARY.md**: Detailed creation info
- **This file**: Quick start reference

**Ready to start?** Run: `npm test tests/exercises/exercise-01.test.js`
