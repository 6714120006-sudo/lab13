# Testing Strategies and Performance Tests - Complete Index

## Overview

This directory contains comprehensive educational examples of 7 testing strategies and 2 performance testing approaches for the fullstack-test-workshop project.

**Total Lines of Code:** 4,186 lines across 9 files
**Total Documentation:** 1,100+ lines in 2 guide files
**All files include bilingual comments** (English + Thai)

---

## Files Created

### Testing Strategies (7 Files - `tests/strategies/`)

1. **mock.test.js** (480 lines)
   - Mock module functions using vi.mock()
   - Mock fetch API for testing API calls
   - Mock timers with vi.useFakeTimers()
   - Mock return values and implementations
   - Verify mocks: calls, arguments, return values
   - Real-world scenarios and best practices

2. **stub.test.js** (452 lines)
   - Stub functions with fixed data returns
   - Stub external dependencies (bcryptjs)
   - Stub environment variables
   - Stub Date.now() for consistent timestamps
   - Difference between mock and stub explained
   - When to use stubs vs mocks

3. **spy.test.js** (463 lines)
   - Spy on function calls with vi.spyOn()
   - Spy on object methods
   - Verify spy arguments and call counts
   - Spy on console methods (log, error, warn)
   - Original function still executes
   - Custom implementations with spies

4. **fixture.test.js** (485 lines)
   - Define reusable test data
   - Factory functions (createTestUser, createTestProduct, createTestOrder)
   - beforeEach setup and afterEach cleanup
   - Shared fixtures across test suites
   - Complex fixture relationships
   - Utility functions and fixture composition

5. **snapshot.test.js** (476 lines)
   - Snapshot product data structures
   - Snapshot API response formats
   - Snapshot formatted currency output
   - Snapshot sanitized input
   - Handle dynamic data in snapshots
   - Inline snapshots
   - When to use vs not use snapshots

6. **parameterized.test.js** (457 lines)
   - test.each() for email validation
   - test.each() for currency formatting
   - test.each() for discount calculation
   - test.each() with multiple parameters
   - describe.each() for multiple test suites
   - Complex data objects
   - Table-driven test format

7. **error-handling.test.js** (608 lines)
   - Test functions throw expected errors
   - Test specific error types
   - Test error messages and details
   - Test async function rejection
   - Test try-catch blocks
   - Test promise rejection handling
   - Test error recovery and retry logic

**Total Strategy Test Lines: 3,421**

### Performance Tests (2 Files - `tests/performance/`)

8. **load-test.js** (322 lines)
   - Standalone Node.js script (no external dependencies)
   - Uses native fetch API
   - Automatic server startup and shutdown
   - Configurable concurrency levels
   - Configurable total requests per scenario
   - Support for GET and POST requests
   - Professional results table output
   - Example scenarios included:
     * GET /api/products (100 requests, 10 concurrent)
     * GET /health (200 requests, 20 concurrent)
     * POST /api/cart (50 requests, 5 concurrent)

   **Run:** `node tests/performance/load-test.js`

   **Metrics Reported:**
   - Total/successful/failed requests
   - Success rate percentage
   - Throughput (requests/second)
   - Response time (min/p50/p95/p99/max)

9. **benchmark.test.js** (443 lines)
   - Micro-benchmarks using vitest bench()
   - Email validation (1000-10,000 iterations)
   - Calculate totals with various array sizes
   - Currency formatting (100-10,000 amounts)
   - Password hashing (intentionally slow operation)
   - Algorithm comparison (for vs forEach vs reduce)
   - Discount calculation (1000-10,000 calls)
   - Input sanitization (1000-10,000 inputs)
   - Token generation (100,000 IDs)

   **Run:** `npm test tests/performance/benchmark.test.js`

**Total Performance Test Lines: 765**

### Documentation Files

10. **TESTING_STRATEGIES.md** (700+ lines)
    - Comprehensive guide to all 7 testing strategies
    - Detailed explanation of each approach
    - When and why to use each strategy
    - Code examples for each technique
    - Benefits and anti-patterns
    - Summary comparison table
    - Bilingual comments throughout

11. **QUICK_REFERENCE.md** (400+ lines)
    - Quick lookup guide for all strategies
    - Code snippets for common patterns
    - Decision tree for choosing strategy
    - File statistics
    - Quick start guide
    - Key takeaways

12. **INDEX.md** (this file)
    - Complete overview of all files
    - File descriptions and locations
    - Quick start instructions
    - How to use each file

---

## File Locations

```
fullstack-test-workshop/
├── tests/
│   ├── strategies/
│   │   ├── mock.test.js                    ✓ Created
│   │   ├── stub.test.js                    ✓ Created
│   │   ├── spy.test.js                     ✓ Created
│   │   ├── fixture.test.js                 ✓ Created
│   │   ├── snapshot.test.js                ✓ Created
│   │   ├── parameterized.test.js           ✓ Created
│   │   └── error-handling.test.js          ✓ Created
│   └── performance/
│       ├── load-test.js                    ✓ Created
│       └── benchmark.test.js               ✓ Created
├── TESTING_STRATEGIES.md                   ✓ Created
├── QUICK_REFERENCE.md                      ✓ Created
└── INDEX.md                                ✓ Created
```

---

## Quick Start Guide

### Step 1: Read the Guides
Start with the documentation to understand concepts:
```bash
# Comprehensive guide
cat TESTING_STRATEGIES.md

# Quick reference
cat QUICK_REFERENCE.md
```

### Step 2: Study the Examples
Read the strategy files in order to learn progressively:
```bash
1. mock.test.js        - Learn mocks first
2. stub.test.js        - Understand stubs
3. spy.test.js         - Spies for verification
4. fixture.test.js     - Reusable test data
5. snapshot.test.js    - Output comparison
6. parameterized.test.js - Data-driven tests
7. error-handling.test.js - Error testing
```

### Step 3: Run Tests
Execute the test files to see them in action:
```bash
# Run all strategy tests
npm test tests/strategies/

# Run specific strategy
npm test tests/strategies/mock.test.js

# Run benchmarks
npm test tests/performance/benchmark.test.js

# Run load test (starts server, runs test, stops server)
node tests/performance/load-test.js
```

### Step 4: Modify and Experiment
Edit the examples to:
- Add more test cases
- Test different functions
- Add more scenarios
- Understand the patterns deeper

---

## Testing Strategies Overview

| Strategy | Purpose | Replaces? | Tracks Calls? | Best For |
|----------|---------|-----------|---------------|----------|
| **Mock** | Replace function completely | YES | YES | External APIs, dependencies |
| **Stub** | Return fixed values | YES | NO | Simple return values |
| **Spy** | Observe without replacing | NO | YES | Verify + execute original |
| **Fixture** | Reusable test data | NO | NO | Multiple tests, DRY principle |
| **Snapshot** | Compare output | NO | NO | Complex structures, format validation |
| **Parameterized** | Test multiple scenarios | NO | NO | Data-driven testing, edge cases |
| **Error Handling** | Test failures | NO | NO | Exception/error handling |
| **Load Test** | Server performance | N/A | N/A | Concurrent requests, throughput |
| **Benchmark** | Function speed | N/A | N/A | Algorithm comparison, bottlenecks |

---

## Key Features

### Educational Quality
- **Bilingual Comments**: English + Thai (ภาษาไทย) for international teams
- **Progressive Complexity**: Simple concepts first, advanced patterns later
- **Real Examples**: Uses actual server functions from the project
- **Best Practices**: Each file explains when to use and not use the strategy
- **Anti-patterns**: Shows common mistakes to avoid

### Code Quality
- **ES Modules**: All files use import/export (no CommonJS)
- **Consistent Style**: Uniform formatting and structure
- **Clear Organization**: Section headers, grouped examples
- **Comprehensive Comments**: Explain the "why" not just the "how"
- **Runnable Code**: All examples can be executed

### Performance Tests
- **No Dependencies**: Load test uses only native Node.js
- **Automatic Management**: Starts/stops server automatically
- **Professional Output**: Beautiful results table
- **Configurable**: Easy to modify scenarios
- **Realistic Metrics**: Measures what matters (throughput, percentiles)

---

## Statistics

```
Total Files Created: 9
Total Lines of Code: 4,186
Total Documentation: 1,100+

Strategy Tests: 7 files
  - mock.test.js: 480 lines
  - stub.test.js: 452 lines
  - spy.test.js: 463 lines
  - fixture.test.js: 485 lines
  - snapshot.test.js: 476 lines
  - parameterized.test.js: 457 lines
  - error-handling.test.js: 608 lines
  Subtotal: 3,421 lines

Performance Tests: 2 files
  - load-test.js: 322 lines
  - benchmark.test.js: 443 lines
  Subtotal: 765 lines

Documentation: 2 files
  - TESTING_STRATEGIES.md: 700+ lines
  - QUICK_REFERENCE.md: 400+ lines
```

---

## Learning Path

### Beginner (1-2 hours)
1. Read: QUICK_REFERENCE.md
2. Study: mock.test.js and stub.test.js
3. Run: `npm test tests/strategies/mock.test.js`
4. Understand: The difference between mocks and stubs

### Intermediate (2-4 hours)
1. Study: spy.test.js, fixture.test.js
2. Read: TESTING_STRATEGIES.md (sections 1-4)
3. Run: `npm test tests/strategies/`
4. Understand: Spies, fixtures, and test data patterns

### Advanced (4+ hours)
1. Study: snapshot.test.js, parameterized.test.js, error-handling.test.js
2. Read: Full TESTING_STRATEGIES.md
3. Run: Performance tests
4. Understand: Advanced patterns and performance testing

### Hands-On Practice
1. Modify test files to test your own functions
2. Add more test cases to examples
3. Create new load test scenarios
4. Write benchmarks for your code
5. Apply patterns to real project

---

## Common Commands

```bash
# Run all strategy tests
npm test tests/strategies/

# Run single strategy test
npm test tests/strategies/mock.test.js

# Run with verbose output
npm test tests/strategies/mock.test.js -- --reporter=verbose

# Run benchmarks
npm test tests/performance/benchmark.test.js

# Run with coverage
npm test tests/strategies/ -- --coverage

# Run with UI
npm run test:ui

# Load test (starts server, runs test, stops server)
node tests/performance/load-test.js

# Watch mode
npm test tests/strategies/mock.test.js -- --watch
```

---

## Bilingual Support

All files include comments in two languages:

**English Example:**
```javascript
// Mock a module function (completely replace it)
// Tests with different input values (validate behavior)
```

**Thai Example:**
```javascript
// ฟังก์ชั่นตรวจสอบเทียม - การสร้างของปลอม
// ทดสอบด้วยค่าอินพุตต่างๆ - ตรวจสอบพฤติกรรม
```

This makes the code accessible to:
- English-speaking developers
- Thai-speaking teams
- International learning environments

---

## What You'll Learn

After studying all files, you'll understand:

✓ The 7 major testing strategies and when to use each
✓ Difference between mocks, stubs, and spies
✓ How to create reusable test fixtures
✓ Snapshot testing and its use cases
✓ Parameterized/data-driven testing patterns
✓ Comprehensive error handling tests
✓ Server load testing practices
✓ Micro-benchmarking techniques
✓ Performance measurement best practices
✓ Professional test organization
✓ Bilingual code documentation
✓ Real-world testing patterns

---

## Next Steps

1. **Read**: Start with QUICK_REFERENCE.md for overview
2. **Study**: Read TESTING_STRATEGIES.md for details
3. **Explore**: Open each test file and read the examples
4. **Run**: Execute tests to see output
5. **Modify**: Change examples to test different functions
6. **Practice**: Apply patterns to your own code
7. **Master**: Create comprehensive test suites for your project

---

## Questions?

Each file contains:
- Clear WHEN TO USE sections
- Real code examples
- Benefits and anti-patterns
- Summary sections with key points
- Comment explanations

Start with any file and follow the progressive examples!

---

**Last Updated:** February 17, 2026
**Files:** 9 (7 test + 2 performance + 1 index)
**Lines of Code:** 4,186
**Documentation:** 1,100+
**Status:** Complete and Ready to Use
