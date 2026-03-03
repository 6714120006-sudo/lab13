# Instructor Guide - Fullstack Test Workshop

## Quick Start for Instructors

### File Locations
```
tests/
├── exercises/
│   ├── exercise-01.test.js    (Unit Tests)
│   ├── exercise-02.test.js    (Integration Tests)
│   └── exercise-03.test.js    (E2E Test Planning)
└── tdd/
    ├── tdd-01-wishlist.test.js      (Feature: Wishlist)
    ├── tdd-02-review.test.js        (Feature: Reviews)
    ├── tdd-03-discount.test.js      (Feature: Discounts)
    └── tdd-04-inventory.test.js     (Feature: Inventory)
```

---

## Exercise Labs - Teaching Strategy

### Exercise 1: Unit Tests (3 hours)

**Setup**:
```bash
npm test tests/exercises/exercise-01.test.js
```

**Learning Path**:
1. Show example test: `isValidEmail('user@example.com')`
2. Students complete TODO #1: email with subdomain
3. Students complete TODO #2: email with plus sign
4. ... continue pattern
5. All 34 tests should pass

**Time Allocation**:
- Introduction (15 min)
- Example walkthrough (15 min)
- Students code (2 hours)
- Review & discussion (15 min)

**Key Points to Emphasize**:
- One assertion per test (mostly)
- Test both success and failure cases
- Test boundary conditions (edge cases)
- Clear test names describe what's tested

**Common Mistakes**:
- Testing multiple things in one test
- Not testing error cases
- Forgetting to test null/undefined
- Wrong expect() matchers

---

### Exercise 2: Integration Tests (3 hours)

**Setup**:
```bash
npm test tests/exercises/exercise-02.test.js
```

**Key Differences from Exercise 1**:
- Tests actual HTTP endpoints
- Server runs on port 3470
- Uses async/await
- beforeAll/afterAll for setup/teardown
- Mock HTTP requests with fetch()

**Learning Path**:
1. Show server startup in beforeAll()
2. Explain example test: GET /api/products
3. Students complete TODO #6: search products
4. Students complete TODO #7: search with special chars
5. Continue with cart, orders, auth endpoints

**Time Allocation**:
- Server setup explanation (20 min)
- Example walkthrough (15 min)
- Students code (2 hours)
- Discussion (10 min)

**Common Mistakes**:
- Forgetting to start server
- Not checking response.status
- Parsing JSON response incorrectly
- Not waiting for async operations
- Not cleaning up server in afterAll()

**Tips**:
- Walk students through fetch() syntax if needed
- Explain why we test APIs (not the server code, but the integration)
- Show how to check response.status and response.json()

---

### Exercise 3: E2E Test Planning (2 hours)

**Setup**:
- Open exercise-03.test.js
- No code to write - this is planning/documentation

**Key Points**:
- E2E tests simulate real user workflows
- Tests multiple systems together (frontend + backend)
- Use data-testid selectors to find elements
- Test complete user journeys, not individual units

**Learning Path**:
1. Explain data-testid selectors (why and how)
2. Walk through one complete workflow (registration → checkout)
3. Discuss why each step is important
4. Have students identify missing tests
5. Students can write comments describing tests they'd write

**Discussion Questions**:
- What would break if we didn't have E2E tests?
- When would you run E2E tests in CI/CD?
- How do E2E tests differ from integration tests?
- Why test accessibility?

**Extension Activity**:
- Have students map out their own workflows
- Discuss which scenarios are most critical
- Talk about test maintenance challenges

---

## TDD Labs - Teaching Strategy

### TDD Methodology (Explain First!)

Before students start coding, teach the TDD cycle:

```
1. RED: Write test that FAILS
   - Test describes desired behavior
   - No implementation exists yet

2. GREEN: Write minimal code to pass
   - Make test pass (even if hacky)
   - Don't worry about perfect code

3. REFACTOR: Improve code
   - Tests verify correctness
   - Safe to refactor with confidence
```

**Why TDD?**
- Tests are actually requirements
- Tests written FIRST provide design
- Refactoring is safe (tests catch regressions)
- Better coverage naturally
- Fewer bugs in production

---

### TDD 1: Wishlist Feature (3-4 hours)

**Setup**:
```bash
npm test tests/tdd/tdd-01-wishlist.test.js
# All tests will FAIL initially - that's expected!
```

**Teaching Steps**:

1. **Preparation (30 min)**:
   - Show tests are failing: `npm test`
   - Explain each test describes desired behavior
   - Point out functions don't exist yet
   - Uncomment import statements in test file

2. **First Implementation (1 hour)**:
   - Implement `addToWishlist()` first
   - Explain data structure needed
   - Show TEST 1 passes
   - Move to TEST 2, etc.

3. **Demo Implementation**:
```javascript
// In server/data/store.js
let wishlists = {}

export function addToWishlist(userId, productId) {
  if (!wishlists[userId]) {
    wishlists[userId] = []
  }
  if (!wishlists[userId].includes(productId)) {
    wishlists[userId].push(productId)
  }
  return true
}

export function getWishlist(userId) {
  return wishlists[userId] || []
}
// ... etc
```

4. **Student Implementation (2 hours)**:
   - Guide students through one function
   - Let them implement remaining functions
   - Watch red tests turn green

5. **Refactoring (30 min)**:
   - Once all tests pass, discuss code quality
   - Could use Set instead of array?
   - Better error handling?
   - Edge cases?

**Key Learning Points**:
- Write test first, then code
- One function at a time
- Tests guide implementation
- Tests verify correctness

**Metrics to Track**:
- How many tests pass after each function
- Celebrate each GREEN test!
- Show code coverage percentage

---

### TDD 2: Product Review Feature (4 hours)

**More Complex than TDD 1**:
- Input validation (rating 1-5, comment length)
- One review per user per product (update vs insert)
- Calculate average rating
- HTML sanitization

**Teaching Approach**:
1. Review TDD 1 approach quickly
2. Students implement more independently
3. Discuss validation strategies
4. Show how to handle edge cases

**Validation Patterns**:
```javascript
// Check rating
if (rating < 1 || rating > 5) {
  throw new Error('Rating must be 1-5')
}

// Check comment length
if (comment.length > 500) {
  return null  // or throw error
}

// Check duplicate (one per user per product)
const existing = reviews.find(r =>
  r.productId === productId && r.userId === userId
)
if (existing) {
  // Update instead of create
}
```

**Discussion Points**:
- Error handling strategies (throw vs return null)
- Data validation importance
- How to calculate averages
- SQL vs in-memory data structures

---

### TDD 3: Discount Rules Engine (5 hours)

**Most Complex TDD Lab**:
- Multiple discount types
- Discount stacking
- Complex calculations
- Business logic edge cases

**Teaching Approach**:
1. Explain all discount types before coding
2. Discuss calculation order
3. Show example calculations
4. Let students implement incrementally

**Key Implementation Points**:

```javascript
// Percentage calculation
discount = subtotal * (value / 100)

// Fixed amount
discount = Math.min(value, subtotal)

// BOGO calculation
const item = cart.items.find(i => i.productId === productId)
const freeItems = Math.floor(item.quantity / buyQty) * freeQty
discount = freeItems * item.price

// Capping discount
totalDiscount = Math.min(totalDiscount, subtotal)
```

**Testing Mindset**:
- Tests ensure correct calculations
- Prevents rounding errors
- Validates edge cases
- Documents expected behavior

---

### TDD 4: Inventory Management (5-6 hours)

**System Thinking**:
- Inventory must maintain consistency
- Multiple operations (reserve, release, sell)
- Real-world complexity

**Key Concept - Stock Balance**:
```javascript
// This invariant MUST always hold:
total = available + reserved + sold
```

**Teaching the Workflow**:

1. **Customer adds to cart** (RESERVE):
   - `checkStock(1, 5)` → Check if available
   - `reserveStock(1, 5)` → Hold the stock

2. **Customer pays** (DECREASE):
   - `decreaseStock(1, 5)` → Finalize sale
   - reserved → 0, sold → 5

3. **Customer cancels** (RELEASE):
   - `releaseStock(1, 5)` → Cancel hold
   - Back to available

**Preventing Bugs**:
- Never allow negative
- Validate all operations
- Maintain invariant (total = available + reserved + sold)
- Test edge cases thoroughly

---

## Grading Rubric

### Exercise Labs (Each 33 points)

**Unit Tests (Exercise 1)**:
- All 34 tests written correctly (20 pts)
- Tests pass (10 pts)
- Proper use of expect() matchers (3 pts)

**Integration Tests (Exercise 2)**:
- All 27 tests written correctly (15 pts)
- Server setup/teardown correct (8 pts)
- Tests pass (7 pts)
- Proper HTTP assertions (3 pts)

**E2E Planning (Exercise 3)**:
- 25 test scenarios described (15 pts)
- Selectors documented (8 pts)
- Workflows clearly explained (7 pts)
- Accessibility tests included (3 pts)

### TDD Labs (Each 25 points)

**TDD 1: Wishlist**:
- All 10 tests pass (15 pts)
- Implementation correct (7 pts)
- Code quality (3 pts)

**TDD 2: Review**:
- Tests pass (12 pts)
- Validation implemented (8 pts)
- Edge cases handled (5 pts)

**TDD 3: Discount**:
- Tests pass (12 pts)
- All discount types work (10 pts)
- Calculations correct (3 pts)

**TDD 4: Inventory**:
- Tests pass (12 pts)
- Workflow correct (10 pts)
- Invariant maintained (3 pts)

---

## Assessment Questions

### For Exercise Labs:

1. "Why do we test both success and failure cases?"
2. "What's the difference between a unit test and integration test?"
3. "What would happen if we removed this test?"
4. "Can you think of an edge case this test misses?"

### For TDD Labs:

1. "Why write tests first instead of code first?"
2. "How did the tests guide your implementation?"
3. "What would happen if you removed this validation?"
4. "How would you handle this edge case differently?"

---

## Troubleshooting Guide

### "Tests won't run"
- Check Node.js version (need 18+)
- Install dependencies: `npm install`
- Check import paths are correct

### "Test times out"
- Server not starting in beforeAll
- Async/await not used properly
- Port already in use

### "Can't find module"
- Check import statements are uncommented
- Functions don't exist yet (implement them!)
- Wrong path to store.js

### "Tests fail with wrong assertions"
- Check test file - examples show correct values
- Recalculate expected results
- Use debugger to inspect actual values

### "Student code works but tests still fail"
- Maybe test has wrong assertion
- Check data types (string vs number)
- Verify calculation logic

---

## Extension Activities

### For Advanced Students:

1. **Add tests for error conditions**:
   - What if userId is null?
   - What if quantity is negative?

2. **Implement additional features**:
   - Wishlist sharing between users
   - Review helpful/unhelpful voting
   - Advanced discount combinations
   - Stock movement history

3. **Performance testing**:
   - How many reviews before slowdown?
   - Can system handle 1M products?

4. **Integration**:
   - Connect features together
   - Test wishlist + reviews
   - Test discounts + inventory

---

## Common Patterns to Highlight

### Pattern 1: Validation
```javascript
// Before business logic, validate inputs
if (rating < 1 || rating > 5) {
  throw new Error('Invalid rating')
}
```

### Pattern 2: Data Structure
```javascript
// Clear structure makes tests easier
let data = {
  userId: {
    items: [1, 2, 3],
    count: 3
  }
}
```

### Pattern 3: Edge Cases
```javascript
// Test boundaries
✓ value = 0
✓ value = 1 (minimum valid)
✓ value = 5 (maximum valid)
✓ value = 6 (invalid)
```

### Pattern 4: State Changes
```javascript
// Verify before and after
const before = getStock(1)
decreaseStock(1, 5)
const after = getStock(1)
expect(before - after).toBe(5)
```

---

## Classroom Activities

### Activity 1: Code Review (30 min)
- Show example implementation
- Students identify potential bugs
- Discuss why tests would catch them

### Activity 2: Test Writing Competition (45 min)
- Create 5 test scenarios
- Students race to write tests
- Grade on test quality, not just passing

### Activity 3: Pair Programming (60 min)
- Students pair up
- One writes test, one writes code
- Swap roles after each function
- Builds collaboration skills

### Activity 4: Debugging Exercise (45 min)
- Provide broken implementation
- Students write tests to find bugs
- Practice test-driven debugging

---

## Time Recommendations

### Full Workshop (40 hours):
- Exercise 1: 3 hours
- Exercise 2: 3 hours
- Exercise 3: 2 hours
- TDD 1: 3 hours
- TDD 2: 4 hours
- TDD 3: 5 hours
- TDD 4: 5 hours
- Projects: 15 hours

### Condensed Version (20 hours):
- Exercise 1: 2 hours
- Exercise 2: 2 hours
- TDD 1-2: 6 hours
- TDD 3-4: 8 hours
- Projects: 2 hours

### Intensive Workshop (3 days):
- Day 1: Exercise 1-2, TDD 1 (8 hours)
- Day 2: TDD 2-3 (8 hours)
- Day 3: TDD 4, Projects (8 hours)

---

## Success Indicators

### Student Should Know:
- ✓ How to write unit tests
- ✓ How to write integration tests
- ✓ TDD red-green-refactor cycle
- ✓ Test-driven development benefits
- ✓ E2E test planning

### Student Should Demonstrate:
- ✓ All exercise tests pass
- ✓ All TDD tests turn green
- ✓ Can explain test purpose
- ✓ Can debug failing tests
- ✓ Can think about edge cases

### Course Completion:
- ✓ 100+ tests written
- ✓ 4 features implemented via TDD
- ✓ Can discuss testing strategies
- ✓ Confident writing tests first

---

**Created**: February 2025
**For**: Fullstack Test Workshop
**Level**: Intermediate
