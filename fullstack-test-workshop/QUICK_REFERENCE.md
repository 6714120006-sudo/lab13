# Testing Strategies Quick Reference

A quick lookup guide for the 7 testing strategies and 2 performance test suites.

## Testing Strategies (7 Files)

### 1. Mock.test.js - Replace Functions Completely
**Purpose:** Control function behavior and verify interactions
**Best For:** External APIs, libraries, dependencies

```javascript
// Mock a function
vi.spyOn(module, 'function').mockReturnValue(expectedValue);

// Verify it was called
expect(mockedFunction).toHaveBeenCalled();
expect(mockedFunction).toHaveBeenCalledWith(arg1, arg2);
expect(mockedFunction).toHaveBeenCalledTimes(2);

// Control return value
mockFunction.mockReturnValue(value);
mockFunction.mockReturnValueOnce(value);
mockFunction.mockImplementation((arg) => arg * 2);

// Mock async
mockFunction.mockResolvedValue(result);
mockFunction.mockRejectedValue(error);
```

---

### 2. Stub.test.js - Return Fixed Values
**Purpose:** Simple test doubles that return data without tracking
**Best For:** Eliminating expensive operations, simple return values

```javascript
// Stub returns data without verification
vi.spyOn(store, 'getProducts')
  .mockReturnValue([{id: 1, name: 'Product'}]);

// No tracking of calls (unlike mock)
// Just get the data you need
const products = store.getProducts();

// Stub environment variables
process.env.API_URL = 'http://test-api.local';

// Stub Date for consistent timestamps
vi.setSystemTime(new Date('2024-01-15'));
```

---

### 3. Spy.test.js - Observe Real Functions
**Purpose:** Verify function was called BUT still execute original
**Best For:** Verifying internal calls, monitoring console, library tracking

```javascript
// Spy calls REAL function and records interaction
const spy = vi.spyOn(validators, 'isValidEmail');
const result = validators.isValidEmail('test@example.com');

// Real function executed: result is true/false
expect(result).toBe(true);

// But we can also verify it was called
expect(spy).toHaveBeenCalledWith('test@example.com');

// Spy on console
const consoleSpy = vi.spyOn(console, 'log');
console.log('message');
expect(consoleSpy).toHaveBeenCalledWith('message');
```

---

### 4. Fixture.test.js - Reusable Test Data
**Purpose:** Eliminate duplicate test data, create objects consistently
**Best For:** Multiple tests needing same data, clean test setup

```javascript
// Static test data
const fixtures = {
  validUser: { email: 'user@example.com', password: 'pass123' },
  validProduct: { id: 1, name: 'Product', price: 1000 }
};

// Factory function
const createTestUser = (overrides = {}) => ({
  id: 1,
  email: 'test@example.com',
  name: 'Test User',
  ...overrides
});

// Setup/teardown
beforeEach(() => {
  testData = createTestUser();
});

afterEach(() => {
  testData = null; // Cleanup
});

// Use in tests
const user = createTestUser({ email: 'alice@example.com' });
```

---

### 5. Snapshot.test.js - Capture & Compare Output
**Purpose:** Detect unintended changes in complex structures
**Best For:** API responses, nested objects, formatted output

```javascript
// Snapshot captures structure
expect(product).toMatchSnapshot();

// Inline snapshot (in test file)
expect(formatted).toMatchInlineSnapshot(`"฿5,000"`);

// First run: creates snapshot
// Future runs: compares to snapshot
// If different: test fails, you review change

// Update snapshot when intentional
npm test -- -u

// Exclude dynamic fields
expect({
  ...response,
  timestamp: expect.any(String) // Don't snapshot timestamps
}).toMatchSnapshot();
```

---

### 6. Parameterized.test.js - Same Test, Different Data
**Purpose:** Test multiple scenarios without repeating code
**Best For:** Validation, edge cases, multiple endpoints

```javascript
// Table-driven tests
const testCases = [
  ['user@example.com', true],
  ['invalid', false],
  ['missing@domain', false]
];

it.each(testCases)(
  'validate "%s" as %s',
  (email, expected) => {
    expect(validators.isValidEmail(email)).toBe(expected);
  }
);

// With descriptions
it.each([
  ['user@example.com', true, 'simple email'],
  ['invalid', false, 'missing @']
])('validate "%s" as %s (%s)', (email, expected, desc) => {
  expect(validators.isValidEmail(email)).toBe(expected);
});

// describe.each for multiple test suites
describe.each(['/api/users', '/api/products'])('%s endpoint', (endpoint) => {
  it('should be accessible', () => {
    expect(endpoint).toBeDefined();
  });
});
```

---

### 7. Error-Handling.test.js - Test Failures
**Purpose:** Verify code handles errors correctly
**Best For:** Input validation, error messages, exception types

```javascript
// Test function throws
expect(() => {
  validateEmail('invalid');
}).toThrow('Invalid email');

// Test error type
expect(() => {
  divide(10, 0);
}).toThrow(RangeError);

// Test no error
expect(() => {
  validateEmail('valid@example.com');
}).not.toThrow();

// Test async rejection
await expect(fetchUser(-1))
  .rejects.toThrow('Invalid ID');

// Test error message
expect(() => {
  process(null);
}).toThrowError(/required/i); // Regex match
```

---

## Performance Tests (2 Files)

### 8. Load Test - Server Under Pressure
**Purpose:** Measure server performance with concurrent requests
**Best For:** Before production, load capacity, response times

```bash
# Run the load test
node tests/performance/load-test.js

# Output includes:
# - Success rate
# - Throughput (requests/second)
# - Response times (min/p50/p95/p99/max)
# - Error rate
```

**Metrics Explained:**
- **Throughput:** How many requests/sec the server handles
- **p95 Latency:** 95% of requests complete within this time
- **p99 Latency:** 99% of requests complete within this time
- **Success Rate:** % of requests that didn't error

**Example Output:**
```
GET /api/products          ✓ 100.00%  100/100  45.87 req/s
Min: 15ms  p50: 22ms  p95: 35ms  p99: 42ms  Max: 51ms
```

---

### 9. Benchmark - Function Speed
**Purpose:** Measure performance of individual functions
**Best For:** Algorithm comparison, bottleneck identification, optimization

```bash
# Run benchmarks
npm test tests/performance/benchmark.test.js
```

**Benchmark Examples Included:**
1. Email validation (1000-10,000 iterations)
2. Array calculations (10-1000 items)
3. Currency formatting (100-10,000 amounts)
4. Password hashing (intentionally slow)
5. Algorithm comparison (for vs forEach vs reduce)
6. Discount lookups (1000-10,000 calls)
7. Token generation (100,000 tokens)

```javascript
// Measure function performance
bench('functionName - description', () => {
  // ... code to benchmark ...
});

// With assertions
it('should complete quickly', () => {
  const start = performance.now();
  // ... code ...
  const duration = performance.now() - start;
  expect(duration).toBeLessThan(50); // < 50ms
});
```

---

## Quick Decision Tree

**Choosing a Testing Strategy:**

```
Are you testing an external dependency or API?
  ├─ YES: Use MOCK (verify calls, control behavior)
  └─ NO: Continue

Need to verify a function was called?
  ├─ YES, and the function should still execute: Use SPY
  ├─ YES, and replace it completely: Use MOCK
  └─ NO: Continue

Just need a simple return value?
  ├─ YES: Use STUB
  └─ NO: Continue

Testing multiple scenarios with same logic?
  ├─ YES: Use PARAMETERIZED
  └─ NO: Continue

Testing complex object structure?
  ├─ YES: Use SNAPSHOT
  └─ NO: Continue

Testing error/exception handling?
  ├─ YES: Use ERROR-HANDLING
  └─ NO: Use FIXTURE or normal test

Need to test server performance?
  ├─ CONCURRENT REQUESTS: Use LOAD-TEST
  ├─ SINGLE FUNCTION SPEED: Use BENCHMARK
  └─ NO: Done!
```

---

## File Statistics

| File | Lines | Purpose |
|------|-------|---------|
| mock.test.js | 480 | Module replacement, interaction verification |
| stub.test.js | 452 | Fixed return values, simple doubles |
| spy.test.js | 463 | Observe real functions while executing |
| fixture.test.js | 485 | Reusable test data and factories |
| snapshot.test.js | 476 | Capture and compare output |
| parameterized.test.js | 457 | Data-driven testing |
| error-handling.test.js | 608 | Exception and error testing |
| load-test.js | 322 | Server load performance (standalone script) |
| benchmark.test.js | 443 | Function micro-benchmarks |
| **Total** | **4186** | Complete testing education |

---

## Running Tests

```bash
# Run all strategy tests
npm test tests/strategies/

# Run specific strategy
npm test tests/strategies/mock.test.js

# Run benchmarks
npm test tests/performance/benchmark.test.js

# Run load test (standalone)
node tests/performance/load-test.js

# Run with coverage
npm test -- --coverage

# Run with UI
npm run test:ui
```

---

## Key Takeaways

**7 Testing Strategies:**
1. **Mock** - Replace completely
2. **Stub** - Return fixed data
3. **Spy** - Observe without replacing
4. **Fixture** - Reusable data
5. **Snapshot** - Compare structure
6. **Parameterized** - Multiple inputs
7. **Error Handling** - Test failures

**2 Performance Tests:**
1. **Load Test** - Server under concurrent load
2. **Benchmark** - Individual function speed

**Golden Rules:**
- Use the simplest strategy that solves the problem
- Don't test implementation, test behavior
- Test error cases as thoroughly as happy paths
- Performance test before optimization
- Profile before guessing

All files include bilingual comments (English + Thai) for international teams!
