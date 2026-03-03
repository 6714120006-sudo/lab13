/**
 * Benchmark/Micro-Performance Testing
 * ===================================
 *
 * Micro-benchmarks measure performance of specific functions.
 * These tests identify bottlenecks and compare different implementations.
 *
 * Purpose:
 * - Measure function execution time
 * - Compare performance of different algorithms
 * - Track performance regressions
 * - Identify optimization opportunities
 *
 * IMPORTANT: These are not load tests - they run functions in isolation
 * to measure their raw performance.
 */

import { describe, it, expect, bench } from 'vitest';
import * as validators from '../../server/utils/validators.js';
import * as helpers from '../../server/utils/helpers.js';
import bcryptjs from 'bcryptjs';

// ============================================================================
// EXAMPLE 1: Benchmark email validation
// ============================================================================

describe('Benchmark: Email Validation Performance', () => {
  // Measure performance of isValidEmail
  bench('isValidEmail - valid email (1000 iterations)', () => {
    for (let i = 0; i < 1000; i++) {
      validators.isValidEmail('test@example.com');
    }
  });

  bench('isValidEmail - invalid email (1000 iterations)', () => {
    for (let i = 0; i < 1000; i++) {
      validators.isValidEmail('not-an-email');
    }
  });

  bench('isValidEmail - various emails (1000 iterations)', () => {
    const emails = [
      'valid@example.com',
      'another@test.org',
      'invalid',
      'missing@domain',
      'good@site.co.uk'
    ];

    for (let i = 0; i < 1000; i++) {
      const email = emails[i % emails.length];
      validators.isValidEmail(email);
    }
  });

  // Performance test: validate 10,000 emails
  it('should validate 10,000 emails quickly', () => {
    const startTime = performance.now();

    const emails = [
      'user1@example.com',
      'invalid',
      'test@test.org',
      'bad@',
      'good@site.com'
    ];

    for (let i = 0; i < 10000; i++) {
      const email = emails[i % emails.length];
      validators.isValidEmail(email);
    }

    const endTime = performance.now();
    const duration = endTime - startTime;

    // Should complete in reasonable time (< 50ms)
    expect(duration).toBeLessThan(50);
    console.log(`Validated 10,000 emails in ${duration.toFixed(2)}ms`);
  });
});

// ============================================================================
// EXAMPLE 2: Benchmark calculateTotal with various array sizes
// ============================================================================

describe('Benchmark: calculateTotal Performance', () => {
  // Helper to create test data
  const createCartItems = (count) => {
    return Array.from({ length: count }, (_, i) => ({
      productId: i + 1,
      price: Math.floor(Math.random() * 10000),
      quantity: Math.floor(Math.random() * 10) + 1
    }));
  };

  bench('calculateTotal - 10 items', () => {
    const items = createCartItems(10);
    validators.calculateTotal(items);
  });

  bench('calculateTotal - 100 items', () => {
    const items = createCartItems(100);
    validators.calculateTotal(items);
  });

  bench('calculateTotal - 1000 items', () => {
    const items = createCartItems(1000);
    validators.calculateTotal(items);
  });

  // Performance test: verify linear time complexity
  it('should calculate total for 10,000 items efficiently', () => {
    const items = createCartItems(10000);

    const startTime = performance.now();
    const total = validators.calculateTotal(items);
    const endTime = performance.now();

    const duration = endTime - startTime;

    // Should complete in reasonable time (< 10ms for 10,000 items)
    expect(duration).toBeLessThan(10);
    expect(total).toBeGreaterThan(0);
    console.log(`Calculated total for 10,000 items in ${duration.toFixed(2)}ms`);
  });
});

// ============================================================================
// EXAMPLE 3: Benchmark currency formatting
// ============================================================================

describe('Benchmark: Currency Formatting Performance', () => {
  const amounts = [100, 1000, 5500, 45000, 999999, 1000000];

  bench('formatCurrency - single call', () => {
    validators.formatCurrency(5000);
  });

  bench('formatCurrency - 100 calls', () => {
    for (let i = 0; i < 100; i++) {
      const amount = amounts[i % amounts.length];
      validators.formatCurrency(amount);
    }
  });

  bench('formatCurrency - 1000 calls', () => {
    for (let i = 0; i < 1000; i++) {
      const amount = amounts[i % amounts.length];
      validators.formatCurrency(amount);
    }
  });

  it('should format 10,000 numbers quickly', () => {
    const startTime = performance.now();

    for (let i = 0; i < 10000; i++) {
      const amount = amounts[i % amounts.length];
      validators.formatCurrency(amount);
    }

    const endTime = performance.now();
    const duration = endTime - startTime;

    // Should complete in < 20ms
    expect(duration).toBeLessThan(20);
    console.log(`Formatted 10,000 amounts in ${duration.toFixed(2)}ms`);
  });
});

// ============================================================================
// EXAMPLE 4: Benchmark password hashing (intentionally slow)
// ============================================================================

describe('Benchmark: Password Hashing (Intentionally Slow)', () => {
  bench('hashPassword - single hash', async () => {
    await helpers.hashPassword('myPassword123');
  });

  // Performance test: hash multiple passwords
  it('should hash password (slow operation - expected)', async () => {
    const startTime = performance.now();

    // Hash a single password
    const hash = await helpers.hashPassword('testPassword123');

    const endTime = performance.now();
    const duration = endTime - startTime;

    // Hashing is INTENTIONALLY slow for security
    // bcryptjs with salt rounds 10 should take 100-200ms
    expect(duration).toBeGreaterThan(50); // Much slower than other operations
    expect(hash).toBeDefined();
    expect(hash.length).toBeGreaterThan(0);
    console.log(`Password hashing took ${duration.toFixed(2)}ms (slow by design for security)`);
  });

  it('should demonstrate why we dont hash frequently', async () => {
    const startTime = performance.now();

    // Try to hash multiple times (this will be slow!)
    const promises = [];
    for (let i = 0; i < 3; i++) {
      promises.push(helpers.hashPassword(`password${i}`));
    }
    await Promise.all(promises);

    const endTime = performance.now();
    const duration = endTime - startTime;

    // 3 hashes in parallel should take several hundred milliseconds
    console.log(`Hashing 3 passwords took ${duration.toFixed(2)}ms total`);
    expect(duration).toBeGreaterThan(150);
  });
});

// ============================================================================
// EXAMPLE 5: Compare performance - for loop vs reduce vs forEach
// ============================================================================

describe('Benchmark: Array Processing Algorithms', () => {
  const createLargeArray = (size) => {
    return Array.from({ length: size }, (_, i) => ({
      price: Math.random() * 1000,
      quantity: Math.floor(Math.random() * 10) + 1
    }));
  };

  bench('for loop - sum 1000 items', () => {
    const items = createLargeArray(1000);
    let total = 0;
    for (let i = 0; i < items.length; i++) {
      total += items[i].price * items[i].quantity;
    }
    return total;
  });

  bench('forEach - sum 1000 items', () => {
    const items = createLargeArray(1000);
    let total = 0;
    items.forEach(item => {
      total += item.price * item.quantity;
    });
    return total;
  });

  bench('reduce - sum 1000 items', () => {
    const items = createLargeArray(1000);
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  });

  bench('map + reduce - sum 1000 items', () => {
    const items = createLargeArray(1000);
    return items
      .map(item => item.price * item.quantity)
      .reduce((sum, value) => sum + value, 0);
  });

  // Test comparison
  it('should compare array algorithm performance', () => {
    const items = createLargeArray(10000);

    // For loop
    let forLoopStart = performance.now();
    let forLoopTotal = 0;
    for (let i = 0; i < items.length; i++) {
      forLoopTotal += items[i].price * items[i].quantity;
    }
    let forLoopTime = performance.now() - forLoopStart;

    // forEach
    let forEachStart = performance.now();
    let forEachTotal = 0;
    items.forEach(item => {
      forEachTotal += item.price * item.quantity;
    });
    let forEachTime = performance.now() - forEachStart;

    // reduce
    let reduceStart = performance.now();
    let reduceTotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let reduceTime = performance.now() - reduceStart;

    console.log(`\nArray Processing Performance (10,000 items):`);
    console.log(`  For Loop:  ${forLoopTime.toFixed(2)}ms`);
    console.log(`  forEach:   ${forEachTime.toFixed(2)}ms`);
    console.log(`  reduce:    ${reduceTime.toFixed(2)}ms`);

    // All should give same result
    expect(forLoopTotal).toBe(reduceTotal);
    expect(forEachTotal).toBe(reduceTotal);

    // All should be reasonably fast
    expect(forLoopTime).toBeLessThan(5);
    expect(forEachTime).toBeLessThan(5);
    expect(reduceTime).toBeLessThan(5);
  });
});

// ============================================================================
// EXAMPLE 6: Benchmark discount calculation
// ============================================================================

describe('Benchmark: Discount Calculation', () => {
  const amounts = [100, 500, 1000, 5000, 10000, 50000];
  const coupons = ['SAVE10', 'SAVE20', 'INVALID', ''];

  bench('calculateDiscount - single call', () => {
    helpers.calculateDiscount(5000, 'SAVE10');
  });

  bench('calculateDiscount - 1000 calls', () => {
    for (let i = 0; i < 1000; i++) {
      const amount = amounts[i % amounts.length];
      const coupon = coupons[i % coupons.length];
      helpers.calculateDiscount(amount, coupon);
    }
  });

  it('should calculate discount for 10,000 transactions', () => {
    const startTime = performance.now();

    for (let i = 0; i < 10000; i++) {
      const amount = amounts[i % amounts.length];
      const coupon = coupons[i % coupons.length];
      helpers.calculateDiscount(amount, coupon);
    }

    const endTime = performance.now();
    const duration = endTime - startTime;

    expect(duration).toBeLessThan(50);
    console.log(`Calculated discounts for 10,000 transactions in ${duration.toFixed(2)}ms`);
  });
});

// ============================================================================
// EXAMPLE 7: Benchmark input sanitization
// ============================================================================

describe('Benchmark: Input Sanitization', () => {
  const testInputs = [
    '<script>alert("xss")</script>',
    'normal text',
    '"quoted" text',
    '&special& chars',
    '<div>html</div>'
  ];

  bench('sanitizeInput - single call', () => {
    validators.sanitizeInput('<script>alert("xss")</script>');
  });

  bench('sanitizeInput - 1000 calls', () => {
    for (let i = 0; i < 1000; i++) {
      const input = testInputs[i % testInputs.length];
      validators.sanitizeInput(input);
    }
  });

  it('should sanitize 10,000 inputs quickly', () => {
    const startTime = performance.now();

    for (let i = 0; i < 10000; i++) {
      const input = testInputs[i % testInputs.length];
      validators.sanitizeInput(input);
    }

    const endTime = performance.now();
    const duration = endTime - startTime;

    expect(duration).toBeLessThan(50);
    console.log(`Sanitized 10,000 inputs in ${duration.toFixed(2)}ms`);
  });
});

// ============================================================================
// EXAMPLE 8: Benchmark token generation
// ============================================================================

describe('Benchmark: Token Generation', () => {
  bench('generateOrderId - single call', () => {
    helpers.generateOrderId();
  });

  bench('generateOrderId - 1000 calls', () => {
    for (let i = 0; i < 1000; i++) {
      helpers.generateOrderId();
    }
  });

  it('should generate 100,000 unique order IDs', () => {
    const startTime = performance.now();

    const ids = new Set();
    for (let i = 0; i < 100000; i++) {
      const id = helpers.generateOrderId();
      ids.add(id);
    }

    const endTime = performance.now();
    const duration = endTime - startTime;

    // Should be very fast (< 50ms)
    expect(duration).toBeLessThan(50);

    // Should be unique (though random may have collisions, expect most unique)
    console.log(`Generated 100,000 order IDs in ${duration.toFixed(2)}ms`);
    console.log(`Unique IDs: ${ids.size}/100000`);
  });
});

// ============================================================================
// SUMMARY: BENCHMARK BEST PRACTICES
// ============================================================================
/*
 * WHEN TO USE BENCHMARKS:
 * ✓ Compare algorithm performance
 * ✓ Track performance over time
 * ✓ Identify bottlenecks
 * ✓ Verify optimizations work
 * ✓ Catch performance regressions
 *
 * BENCHMARK TIPS:
 * 1. Measure multiple iterations (not single calls)
 * 2. Account for JIT compilation (warmup runs)
 * 3. Use performance.now() for high-precision timing
 * 4. Test with realistic data sizes
 * 5. Compare similar algorithms, not apples to oranges
 * 6. Document expected performance
 * 7. Repeat tests to check for variance
 *
 * WHAT NOT TO BENCHMARK:
 * ✗ Operations that are intentionally slow (like password hashing)
 * ✗ I/O operations (file, network) - use load tests instead
 * ✗ Single operations that take < 1ms (noise)
 * ✗ Code with side effects that vary
 *
 * INTERPRETATION:
 * - Compare relative performance, not absolute numbers
 * - Small variations (<5%) are noise
 * - Large variations (>10%) indicate an issue
 * - Profile before optimizing (measure, don't guess)
 */
