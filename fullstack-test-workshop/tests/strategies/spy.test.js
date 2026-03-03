/**
 * Spy Testing Strategy Examples
 * =============================
 *
 * Spies (Spy = จ้างสอบสวนวงการ) are test doubles that observe function calls
 * WITHOUT replacing the original implementation. Spies:
 * - Call the original function
 * - Track how many times it was called
 * - Record what arguments it was called with
 * - Record what it returned
 *
 * KEY DIFFERENCES:
 * - Mock: Replaces function completely, prevents original from running
 * - Stub: Returns fixed value, prevents original from running
 * - Spy: Calls original function BUT records the interaction
 *
 * WHEN TO USE SPIES:
 * - When you need to verify a function was called, but still execute it
 * - Spying on console.log/console.error/console.warn
 * - Verifying that code triggers the right functions
 * - Testing code that has side effects you want to verify
 * - Wrapping a real implementation to monitor it
 *
 * ADVANTAGE OVER MOCK/STUB:
 * Spies let you have the best of both worlds:
 * - Real function execution (like no test double)
 * - Verification of calls (like mock)
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import * as validators from '../../server/utils/validators.js';
import * as helpers from '../../server/utils/helpers.js';
import * as store from '../../server/data/store.js';

// ============================================================================
// EXAMPLE 1: Spy on a function call (vi.spyOn)
// ============================================================================

describe('Spy on Function Calls', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should spy on validation function and verify it was called', () => {
    // Spy on the isValidEmail function
    // This will call the REAL isValidEmail, but record the interaction
    const emailSpy = vi.spyOn(validators, 'isValidEmail');

    // Execute: Call the function
    const result = validators.isValidEmail('test@example.com');

    // Assert: Verify the spy was called
    expect(emailSpy).toHaveBeenCalled();
    expect(emailSpy).toHaveBeenCalledWith('test@example.com');
    expect(emailSpy).toHaveBeenCalledTimes(1);

    // Also verify the REAL function worked correctly
    expect(result).toBe(true);
  });

  it('should spy on calculateTotal and verify it returns correct value', () => {
    const calculateTotalSpy = vi.spyOn(validators, 'calculateTotal');

    // Execute
    const items = [
      { price: 100, quantity: 2 },
      { price: 50, quantity: 1 }
    ];
    const total = validators.calculateTotal(items);

    // Assert: Verify spy was called
    expect(calculateTotalSpy).toHaveBeenCalledWith(items);

    // Verify REAL calculation worked
    expect(total).toBe(250); // (100*2) + (50*1)

    // Access spy data
    expect(calculateTotalSpy.mock.results[0].value).toBe(250);
  });
});

// ============================================================================
// EXAMPLE 2: Spy on object method
// ============================================================================

describe('Spy on Object Methods', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should spy on Date.toISOString() method', () => {
    const date = new Date('2024-01-15T10:30:00Z');
    const isoStringSpy = vi.spyOn(date, 'toISOString');

    // Execute
    const isoString = date.toISOString();

    // Assert: Verify spy was called
    expect(isoStringSpy).toHaveBeenCalled();
    expect(isoStringSpy).toHaveBeenCalledTimes(1);

    // Verify REAL method worked
    expect(isoString).toBe('2024-01-15T10:30:00.000Z');
  });

  it('should spy on array methods', () => {
    const numbers = [1, 2, 3, 4, 5];
    const filterSpy = vi.spyOn(numbers, 'filter');

    // Execute
    const evens = numbers.filter(n => n % 2 === 0);

    // Assert
    expect(filterSpy).toHaveBeenCalled();
    expect(evens).toEqual([2, 4]);
  });

  it('should spy on object method calls', () => {
    const user = {
      email: 'test@example.com',
      getEmail: function() {
        return this.email;
      }
    };

    const getEmailSpy = vi.spyOn(user, 'getEmail');

    // Execute
    const email = user.getEmail();

    // Assert
    expect(getEmailSpy).toHaveBeenCalled();
    expect(email).toBe('test@example.com');
  });
});

// ============================================================================
// EXAMPLE 3: Verify spy was called with correct arguments
// ============================================================================

describe('Verify Spy Arguments', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should verify spy was called with exact arguments', () => {
    const formatCurrencySpy = vi.spyOn(validators, 'formatCurrency');

    // Execute
    validators.formatCurrency(45000);
    validators.formatCurrency(1500);

    // Assert: Verify calls with specific arguments
    expect(formatCurrencySpy).toHaveBeenCalledWith(45000);
    expect(formatCurrencySpy).toHaveBeenCalledWith(1500);
    expect(formatCurrencySpy).toHaveBeenCalledTimes(2);
  });

  it('should verify specific call with toHaveBeenNthCalledWith', () => {
    const sanitizeSpy = vi.spyOn(validators, 'sanitizeInput');

    // Execute: Make multiple calls
    validators.sanitizeInput('<script>alert("xss")</script>');
    validators.sanitizeInput('  spaces  ');
    validators.sanitizeInput('"quotes"');

    // Assert: Verify specific calls
    expect(sanitizeSpy).toHaveBeenNthCalledWith(
      1,
      '<script>alert("xss")</script>'
    );
    expect(sanitizeSpy).toHaveBeenNthCalledWith(2, '  spaces  ');
    expect(sanitizeSpy).toHaveBeenNthCalledWith(3, '"quotes"');
  });

  it('should access all arguments from spy', () => {
    const validateNameSpy = vi.spyOn(validators, 'isValidName');

    // Execute
    validators.isValidName('Alice');
    validators.isValidName('Bob');
    validators.isValidName('Charlie');

    // Assert: Access raw call arguments
    expect(validateNameSpy.mock.calls).toHaveLength(3);
    expect(validateNameSpy.mock.calls[0][0]).toBe('Alice');
    expect(validateNameSpy.mock.calls[1][0]).toBe('Bob');
    expect(validateNameSpy.mock.calls[2][0]).toBe('Charlie');
  });

  it('should verify spy was called with expect.any() matcher', () => {
    const formatCurrencySpy = vi.spyOn(validators, 'formatCurrency');

    // Execute
    validators.formatCurrency(5000);

    // Assert: Match argument type without exact value
    expect(formatCurrencySpy).toHaveBeenCalledWith(expect.any(Number));
  });
});

// ============================================================================
// EXAMPLE 4: Spy on console.log/console.error/console.warn
// ============================================================================

describe('Spy on Console Methods', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should spy on console.log to verify logging', () => {
    const consoleSpy = vi.spyOn(console, 'log');

    // Execute: Some code that logs
    console.log('User created successfully');
    console.log({ userId: 1, email: 'test@example.com' });

    // Assert
    expect(consoleSpy).toHaveBeenCalled();
    expect(consoleSpy).toHaveBeenCalledTimes(2);
    expect(consoleSpy).toHaveBeenNthCalledWith(1, 'User created successfully');
  });

  it('should spy on console.error for error handling', () => {
    const errorSpy = vi.spyOn(console, 'error');

    // Simulate code that logs errors
    try {
      throw new Error('Database connection failed');
    } catch (error) {
      console.error('Database error:', error.message);
    }

    // Assert
    expect(errorSpy).toHaveBeenCalled();
    expect(errorSpy).toHaveBeenCalledWith('Database error:', 'Database connection failed');
  });

  it('should spy on console.warn for warnings', () => {
    const warnSpy = vi.spyOn(console, 'warn');

    // Simulate deprecation warning
    console.warn('This function is deprecated. Use newFunction() instead.');

    // Assert
    expect(warnSpy).toHaveBeenCalledWith(
      'This function is deprecated. Use newFunction() instead.'
    );
  });

  it('should verify console output during function execution', () => {
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation();

    // Execute: Function that logs internally
    function processOrder(orderId) {
      console.log(`Processing order ${orderId}`);
      return { id: orderId, status: 'processed' };
    }

    const result = processOrder(123);

    // Assert
    expect(consoleSpy).toHaveBeenCalledWith('Processing order 123');
    expect(result.id).toBe(123);
  });
});

// ============================================================================
// EXAMPLE 5: Spy preserves original implementation
// ============================================================================

describe('Spy Preserves Original Implementation', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should verify spy calls original function', () => {
    const isValidEmailSpy = vi.spyOn(validators, 'isValidEmail');

    // Execute: Call function through spy
    const validEmail = validators.isValidEmail('user@example.com');
    const invalidEmail = validators.isValidEmail('not-an-email');

    // Assert: Verify original logic still works
    expect(validEmail).toBe(true);
    expect(invalidEmail).toBe(false);

    // Verify spy tracked calls
    expect(isValidEmailSpy).toHaveBeenCalledTimes(2);
  });

  it('should verify spy doesnt prevent side effects', () => {
    // Create a function with side effects
    let callCount = 0;
    const incrementCounter = {
      increment: () => {
        callCount++;
        return callCount;
      }
    };

    const incrementSpy = vi.spyOn(incrementCounter, 'increment');

    // Execute: Call through spy
    const result1 = incrementCounter.increment();
    const result2 = incrementCounter.increment();
    const result3 = incrementCounter.increment();

    // Assert: Original side effect (incrementing) still happens
    expect(result1).toBe(1);
    expect(result2).toBe(2);
    expect(result3).toBe(3);
    expect(callCount).toBe(3);

    // Verify spy recorded calls
    expect(incrementSpy).toHaveBeenCalledTimes(3);
  });

  it('should verify spy on math operations', () => {
    const mathSpy = vi.spyOn(Math, 'floor');

    // Execute
    Math.floor(3.7);
    Math.floor(9.2);

    // Assert: Original Math.floor works
    expect(Math.floor(3.7)).toBe(3);
    expect(Math.floor(9.2)).toBe(9);

    // Verify spy tracked calls
    expect(mathSpy).toHaveBeenCalledTimes(4); // 2 test calls + 2 assertion calls
  });
});

// ============================================================================
// EXAMPLE 6: Restore spy after test
// ============================================================================

describe('Restore Spy After Test', () => {
  it('first test - spy is active', () => {
    const consoleSpy = vi.spyOn(console, 'log');

    console.log('This is logged');

    expect(consoleSpy).toHaveBeenCalled();
    // Note: No restore here, it's in afterEach
  });

  it('second test - spy is restored', () => {
    // The spy from previous test is gone thanks to vi.restoreAllMocks()
    // in afterEach of the entire describe block
    const consoleSpy = vi.spyOn(console, 'log');

    console.log('This is a fresh spy');

    expect(consoleSpy).toHaveBeenCalledTimes(1);
  });

  afterEach(() => {
    // Restore all spies after each test
    vi.restoreAllMocks();
  });
});

// ============================================================================
// EXAMPLE 7: Spy with mockImplementation
// ============================================================================

describe('Spy with Custom Implementation', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should spy and override implementation for specific test', () => {
    // Spy on function but override its behavior
    const calculateTotalSpy = vi.spyOn(validators, 'calculateTotal')
      .mockImplementation((items) => {
        // Custom implementation for test
        return items.length * 100; // Fixed amount per item
      });

    // Execute
    const items = [{ price: 500 }, { price: 300 }];
    const total = validators.calculateTotal(items);

    // Assert
    expect(total).toBe(200); // 2 items * 100
    expect(calculateTotalSpy).toHaveBeenCalledWith(items);
  });

  it('should use mockReturnValueOnce to override single call', () => {
    const isValidPasswordSpy = vi.spyOn(validators, 'isValidPassword')
      .mockReturnValueOnce(true); // Override first call

    // Execute
    const first = validators.isValidPassword('short'); // Would normally be false
    const second = validators.isValidPassword('short'); // Now uses real logic

    // Assert
    expect(first).toBe(true);   // Overridden by mockReturnValueOnce
    expect(second).toBe(false); // Uses real isValidPassword
  });
});

// ============================================================================
// EXAMPLE 8: Practical spy scenario - verify order processing
// ============================================================================

describe('Practical: Spy on Order Processing Flow', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should spy on multiple functions in order flow', () => {
    // Spy on multiple validators to track order validation flow
    const validateQuantitySpy = vi.spyOn(validators, 'isValidQuantity');
    const validateProductSpy = vi.spyOn(validators, 'isValidProductId');
    const calculateTotalSpy = vi.spyOn(validators, 'calculateTotal');

    // Execute: Simulate adding items and calculating total
    const isQuantityValid = validators.isValidQuantity(5);
    const isProductValid = validators.isValidProductId(1);
    const items = [
      { productId: 1, price: 1000, quantity: 2 },
      { productId: 2, price: 500, quantity: 3 }
    ];
    const total = validators.calculateTotal(items);

    // Assert: Verify all validation steps were called
    expect(validateQuantitySpy).toHaveBeenCalled();
    expect(validateProductSpy).toHaveBeenCalled();
    expect(calculateTotalSpy).toHaveBeenCalledWith(items);

    // Verify correct results
    expect(isQuantityValid).toBe(true);
    expect(isProductValid).toBe(true);
    expect(total).toBe(3500); // (1000*2) + (500*3)
  });
});

// ============================================================================
// SUMMARY: SPY CHARACTERISTICS
// ============================================================================
/*
 * WHEN YOU USE A SPY:
 * ✓ Original function is executed
 * ✓ Can verify function was called
 * ✓ Can verify what arguments it received
 * ✓ Can verify its return value
 * ✓ Side effects happen normally
 *
 * COMMON SPY USE CASES:
 * 1. Verify internal function calls
 * 2. Monitor console output/logging
 * 3. Track method calls on objects
 * 4. Verify integration between functions
 * 5. Monitor library function usage
 *
 * SPY VS MOCK VS STUB:
 * - SPY:  Calls original + records interaction (best of both worlds)
 * - MOCK: Replaces function + records interaction (verify calling pattern)
 * - STUB: Replaces function + no recording (simple return value)
 */
