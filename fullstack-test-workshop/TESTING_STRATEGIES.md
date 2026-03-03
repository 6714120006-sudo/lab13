# Testing Strategies and Performance Tests Guide

This guide covers all the testing strategy examples and performance tests in the `/tests/strategies/` and `/tests/performance/` directories.

## Table of Contents

1. [Testing Strategies](#testing-strategies)
   - [Mock Testing](#1-mock-testing)
   - [Stub Testing](#2-stub-testing)
   - [Spy Testing](#3-spy-testing)
   - [Test Fixtures](#4-test-fixtures)
   - [Snapshot Testing](#5-snapshot-testing)
   - [Parameterized Testing](#6-parameterized-testing)
   - [Error Handling Testing](#7-error-handling-testing)

2. [Performance Tests](#performance-tests)
   - [Load Testing](#8-load-testing)
   - [Micro Benchmarking](#9-micro-benchmarking)

---

## Testing Strategies

### 1. Mock Testing (`tests/strategies/mock.test.js`)

**What are Mocks?**
Mocks are test doubles that completely replace a function or module with a test version. They track how they're called and allow you to control their behavior.

**When to Use Mocks:**
- Testing API calls without hitting real servers
- Testing code that depends on external libraries
- Verifying function is called correctly
- Avoiding expensive operations (I/O, database queries)

**Key Concepts Covered:**
- `vi.mock()` - Mock entire modules
- `vi.fn()` - Create mock functions
- `.mockReturnValue()` - Control return value
- `.mockImplementation()` - Custom mock logic
- `.mockReturnValueOnce()` - Override single call
- `.toHaveBeenCalled()` - Verify function was called
- `.toHaveBeenCalledWith()` - Verify arguments
- `.toHaveBeenCalledTimes()` - Verify call count

**Example Use Cases:**
```javascript
// Mock bcryptjs to avoid slow hashing in tests
vi.mock('bcryptjs', () => ({...}));

// Mock fetch API
global.fetch.mockResolvedValueOnce({ok: true, json: async () => ({...})});

// Verify a function was called
expect(notifyUser).toHaveBeenCalledWith('user@example.com');
```

---

### 2. Stub Testing (`tests/strategies/stub.test.js`)

**What are Stubs?**
Stubs are simple test doubles that return fixed values without tracking interactions. They're lighter weight than mocks.

**When to Use Stubs:**
- When you only care about the return value
- To eliminate external dependencies
- To speed up tests by avoiding expensive operations
- For cleaner, simpler test setup

**Key Differences from Mocks:**
- Mocks: Complete replacement that tracks calls
- Stubs: Simple replacement that just returns a value
- Use **Mock** when: "Was this function called?"
- Use **Stub** when: "What should this function return?"

**Example Use Cases:**
```javascript
// Stub product data
vi.spyOn(store, 'getProducts').mockReturnValue(stubProducts);

// Stub database operations
vi.spyOn(store, 'createUser').mockReturnValue(stubUser);

// Stub environment variables
process.env.API_URL = 'http://test-api.local';

// Stub Date.now() for consistent timestamps
vi.setSystemTime(new Date('2024-01-15'));
```

---

### 3. Spy Testing (`tests/strategies/spy.test.js`)

**What are Spies?**
Spies observe function calls WITHOUT replacing the original function. They call the real function but record the interaction.

**When to Use Spies:**
- When you need to verify a function was called AND it should still execute
- Spying on console.log/console.error/console.warn
- Verifying code triggers correct functions
- Monitoring library function usage

**Key Difference from Mock:**
- Mock: Replaces function, prevents original from running
- Spy: Calls original function but records the interaction

**Example Use Cases:**
```javascript
// Spy on real function but verify it was called
const emailSpy = vi.spyOn(validators, 'isValidEmail');
validators.isValidEmail('test@example.com');
expect(emailSpy).toHaveBeenCalledWith('test@example.com');

// Spy on console
const consoleSpy = vi.spyOn(console, 'log');
console.log('message');
expect(consoleSpy).toHaveBeenCalledWith('message');
```

---

### 4. Test Fixtures (`tests/strategies/fixture.test.js`)

**What are Fixtures?**
Fixtures are reusable test data and setup functions that eliminate code duplication across tests.

**Components of Fixtures:**
1. **Static test data** - Fixed objects that multiple tests use
2. **Factory functions** - Functions that create test objects with customization
3. **beforeEach** - Setup code that runs before each test
4. **afterEach** - Cleanup code that runs after each test

**Example Fixtures:**
```javascript
// Factory function to create test users
const createTestUser = (overrides = {}) => {
  return {
    id: 1,
    email: 'test@example.com',
    name: 'Test User',
    ...overrides // Allow customization
  };
};

// Use in tests
const user = createTestUser({ email: 'alice@example.com' });
```

**Benefits:**
- DRY: Write test data once, use everywhere
- Easier maintenance: Change data in one place
- Better readability: Test intent is clear
- Consistency: All tests use same data format

---

### 5. Snapshot Testing (`tests/strategies/snapshot.test.js`)

**What are Snapshots?**
Snapshots capture the exact output of code at a point in time and store it. Future runs compare new output against the stored snapshot.

**When to Use Snapshots:**
- Complex nested object structures
- API response formats
- Generated output (formatted strings, HTML, JSON)
- Format validation

**When NOT to Use Snapshots:**
- Simple boolean/number assertions (use explicit checks)
- Dynamic data (timestamps, IDs, random values)
- Values that change frequently

**Example Use Cases:**
```javascript
// Snapshot complex object
expect(product).toMatchSnapshot();

// Inline snapshot (stored in test file)
expect(formatted).toMatchInlineSnapshot(`"฿5,000"`);
```

**Workflow:**
1. First run: Snapshot created and stored
2. Subsequent runs: Current output compared to snapshot
3. If different: Test fails, you review the change
4. If intentional: Update snapshot with `-u` flag

---

### 6. Parameterized Testing (`tests/strategies/parameterized.test.js`)

**What is Parameterized Testing?**
Also called data-driven testing - run the same test logic with different input data.

**Benefits:**
- DRY: Don't repeat test logic multiple times
- Easy to add test cases: just add data
- Better coverage: test more scenarios with minimal code
- Clear data: test cases visible as organized data

**Syntax:**
```javascript
const testCases = [
  ['user@example.com', true],
  ['invalid', false],
  ['missing@domain', false]
];

it.each(testCases)('validate %s as %s', (email, expected) => {
  expect(validators.isValidEmail(email)).toBe(expected);
});
```

**Placeholders:**
- `%s` - string
- `%i` - integer
- `%j` - object (JSON)
- `%d` - decimal number
- `$variable` - variable from object test case

---

### 7. Error Handling Testing (`tests/strategies/error-handling.test.js`)

**What is Error Testing?**
Tests verify that code properly handles failures and exceptions.

**Key Matchers:**
- `.toThrow()` - Function throws when called
- `.toThrow(ErrorType)` - Thrown error is specific type
- `.toThrow('message')` - Error message matches
- `.rejects.toThrow()` - Async function rejects
- `.not.toThrow()` - Function does NOT throw

**Example Use Cases:**
```javascript
// Test that function throws
expect(() => {
  validateEmail('invalid');
}).toThrow('Invalid email');

// Test async rejection
await expect(fetchUser(-1)).rejects.toThrow('Invalid ID');

// Test no error thrown
expect(() => {
  validateEmail('valid@example.com');
}).not.toThrow();
```

**What to Test:**
- Input validation errors
- Resource not found (404)
- Permission denied (403)
- Invalid data type (TypeError)
- Out of range (RangeError)
- Network/connection errors
- Async operation failures

---

## Performance Tests

### 8. Load Testing (`tests/performance/load-test.js`)

**What is Load Testing?**
Load testing measures server performance under concurrent load with many simultaneous requests.

**Features:**
- Configurable concurrency level
- Automatic server startup/shutdown
- Detailed performance metrics
- Results table output
- Support for GET and POST requests

**Running the Load Test:**
```bash
node tests/performance/load-test.js
```

**Metrics Reported:**
- **Total Requests** - Number of requests sent
- **Success Rate** - Percentage of successful requests
- **Throughput** - Requests per second
- **Latency Stats:**
  - Min/Max response time
  - p50 (median)
  - p95 (95th percentile)
  - p99 (99th percentile)

**Example Output:**
```
Scenario                  Status       Requests  Throughput    Avg (ms)
GET /api/products         ✓ 100.00%    100/100   45.87 req/s   23ms
GET /health               ✓ 100.00%    200/200   178.57 req/s  4ms

Min (ms)  p50 (ms)  p95 (ms)  p99 (ms)  Max (ms)
15        22        35        42        51
1         3         6         8         15
```

**Customizing Tests:**
Edit the `testScenarios` array to modify:
- `url` - API endpoint to test
- `method` - HTTP method (GET, POST, etc.)
- `body` - Request body for POST
- `concurrency` - Number of simultaneous requests
- `totalRequests` - Total requests to send

**Key Insights:**
- p95 is more important than average (detects slow outliers)
- Throughput shows how many requests/second the server handles
- Error rate indicates server stability
- Consistency in latency is important (low variance)

---

### 9. Micro Benchmarking (`tests/performance/benchmark.test.js`)

**What is Micro Benchmarking?**
Measures performance of individual functions in isolation to identify bottlenecks and compare implementations.

**Running Benchmarks:**
```bash
# Run all benchmark tests
npm test tests/performance/benchmark.test.js

# With vitest UI
npm run test:ui
```

**Example Benchmarks Included:**

1. **Email Validation**
   - Measure performance with 1000-10,000 iterations
   - Compare valid vs invalid email patterns

2. **Calculate Total**
   - Test with different array sizes (10, 100, 1000 items)
   - Verify linear time complexity

3. **Currency Formatting**
   - 100-10,000 formatting operations
   - Verify reasonable performance

4. **Password Hashing**
   - Intentionally slow operation (security feature)
   - Demonstrates why hashing should be minimal

5. **Algorithm Comparison**
   - for loop vs forEach vs reduce
   - Same operation, different implementations
   - Shows performance trade-offs

6. **Discount Calculation**
   - 1000-10,000 discount lookups
   - Verify fast lookup performance

7. **Token Generation**
   - 100,000 unique order ID generation
   - Verify speed and uniqueness

**Syntax:**
```javascript
// Using bench() for performance measurement
bench('isValidEmail - 1000 iterations', () => {
  for (let i = 0; i < 1000; i++) {
    validators.isValidEmail('test@example.com');
  }
});

// Using it() with performance assertions
it('should validate 10,000 emails quickly', () => {
  const startTime = performance.now();

  for (let i = 0; i < 10000; i++) {
    validators.isValidEmail('test@example.com');
  }

  const duration = performance.now() - startTime;
  expect(duration).toBeLessThan(50); // Should complete in < 50ms
});
```

**Interpreting Results:**
- Compare **relative** performance (not absolute numbers)
- Small variations (<5%) are noise
- Large variations (>10%) indicate an issue
- Profile before optimizing (measure, don't guess)

**What NOT to Benchmark:**
- Operations that are intentionally slow (password hashing)
- I/O operations (use load tests instead)
- Single operations taking < 1ms (too small)
- Code with varying side effects

---

## Running All Tests

```bash
# Run all strategy tests
npm test tests/strategies/

# Run specific strategy test
npm test tests/strategies/mock.test.js

# Run all performance tests (benchmarks)
npm test tests/performance/benchmark.test.js

# Run load test (standalone script)
node tests/performance/load-test.js

# Run everything with coverage
npm test -- --coverage
```

---

## Summary Table

| Strategy | Purpose | When to Use | Key Feature |
|----------|---------|-----------|------------|
| **Mock** | Replace function completely | Verify interactions | Tracks calls |
| **Stub** | Return fixed value | Simple return values | Fast, lightweight |
| **Spy** | Observe real function | Verify + execute | Calls original |
| **Fixture** | Reusable test data | Multiple tests need same data | DRY principle |
| **Snapshot** | Capture output | Complex structures | Change detection |
| **Parameterized** | Same test, different data | Multiple input scenarios | Reduced duplication |
| **Error** | Test failures | Error cases | Exception handling |
| **Load Test** | Server under load | Concurrent requests | Performance metrics |
| **Benchmark** | Function performance | Algorithm comparison | Speed measurement |

---

## Bilingual Comments

All test files include both English and Thai comments to help teams in different regions:

- **English**: Clear explanation of concepts
- **Thai (ภาษาไทย)**: Concise translations for quick reference

Example:
```javascript
// Mock validation function (ฟังก์ชันตรวจสอบเทียม)
// Tests with different input values (ทดสอบด้วยค่าอินพุตต่างๆ)
```

---

## Best Practices

1. **Use Mocks** for external dependencies and API calls
2. **Use Stubs** for simple test data that doesn't need verification
3. **Use Spies** when you need to verify AND execute the real function
4. **Use Fixtures** to reduce test data duplication
5. **Use Snapshots** for complex structures, not simple values
6. **Use Parameterized Tests** for multiple input scenarios
7. **Test Error Cases** as thoroughly as happy paths
8. **Load Test** before production deployment
9. **Benchmark** when optimizing performance-critical code
10. **Profile First** - measure before guessing what needs optimization

---

## Learning Resources

Each test file is structured as an educational guide with:
- Clear section headers
- Bilingual comments (English + Thai)
- Practical examples
- Common patterns and anti-patterns
- Use case explanations
- Summary sections with best practices

Start with **mock.test.js** to learn the basics, then explore other strategies based on your testing needs.
