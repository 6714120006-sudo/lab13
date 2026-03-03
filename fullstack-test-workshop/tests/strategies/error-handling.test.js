/**
 * Error Handling Testing Strategy Examples
 * ========================================
 *
 * Error handling tests verify that your code properly handles failures
 * and exceptions. These tests ensure:
 * - Functions throw expected errors
 * - Error messages are clear and helpful
 * - Error types are correct
 * - Async functions reject appropriately
 * - Try-catch blocks work as expected
 *
 * MATCHERS FOR ERROR TESTING:
 * - toThrow() - function throws when called
 * - toThrowError() - thrown error matches type/message
 * - rejects.toThrow() - async function rejects
 * - rejects.toThrowError() - rejected error matches
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as validators from '../../server/utils/validators.js';
import * as helpers from '../../server/utils/helpers.js';
import * as store from '../../server/data/store.js';

// ============================================================================
// EXAMPLE 1: Test that function throws expected error
// ============================================================================

describe('Error Handling: Throw Expected Errors', () => {
  it('should throw error for invalid input', () => {
    // Function that throws
    const validateInput = (input) => {
      if (!input) {
        throw new Error('Input is required');
      }
      return true;
    };

    // Test that it throws
    expect(() => {
      validateInput(null);
    }).toThrow();

    // Test that it throws with specific message
    expect(() => {
      validateInput(null);
    }).toThrow('Input is required');
  });

  it('should throw error with specific type', () => {
    const divide = (a, b) => {
      if (b === 0) {
        throw new RangeError('Cannot divide by zero');
      }
      return a / b;
    };

    // Verify error type
    expect(() => {
      divide(10, 0);
    }).toThrow(RangeError);
  });

  it('should throw error with exact message match', () => {
    const processPayment = (amount) => {
      if (amount < 0) {
        throw new Error('Amount cannot be negative');
      }
      return { success: true, amount };
    };

    // Test specific error message
    expect(() => {
      processPayment(-100);
    }).toThrowError('Amount cannot be negative');
  });

  it('should throw custom error with properties', () => {
    class ValidationError extends Error {
      constructor(message, field) {
        super(message);
        this.name = 'ValidationError';
        this.field = field;
      }
    }

    const validateEmail = (email) => {
      if (!email.includes('@')) {
        throw new ValidationError('Invalid email format', 'email');
      }
      return true;
    };

    // Test custom error
    expect(() => {
      validateEmail('notanemail');
    }).toThrow(ValidationError);
  });
});

// ============================================================================
// EXAMPLE 2: Test that function does NOT throw
// ============================================================================

describe('Error Handling: Verify No Errors Thrown', () => {
  it('should not throw for valid input', () => {
    const validateEmail = (email) => {
      if (!email.includes('@')) {
        throw new Error('Invalid email');
      }
      return true;
    };

    // Verify it doesn't throw
    expect(() => {
      validateEmail('valid@example.com');
    }).not.toThrow();
  });

  it('should execute successfully without throwing', () => {
    const result = validators.calculateTotal([
      { price: 100, quantity: 2 },
      { price: 50, quantity: 1 }
    ]);

    expect(result).toBe(250);
    // If it threw, the test would fail above
  });
});

// ============================================================================
// EXAMPLE 3: Test async function rejection
// ============================================================================

describe('Error Handling: Async Function Rejection', () => {
  it('should reject with error message', async () => {
    const fetchUser = async (id) => {
      if (id < 0) {
        throw new Error('User ID must be positive');
      }
      return { id, name: 'User' };
    };

    // Test async function rejects
    await expect(fetchUser(-1)).rejects.toThrow('User ID must be positive');
  });

  it('should reject with specific error type', async () => {
    const connectDatabase = async () => {
      throw new Error('Database connection failed');
    };

    // Test that promise is rejected
    await expect(connectDatabase()).rejects.toThrow();
  });

  it('should reject for invalid parameters', async () => {
    const validateAndProcess = async (data) => {
      if (!data) {
        return Promise.reject(new Error('Data is required'));
      }
      return { success: true, data };
    };

    // Test rejected promise
    await expect(validateAndProcess(null)).rejects.toThrow('Data is required');
  });

  it('should handle rejection in async function', async () => {
    const processAsync = async (shouldFail) => {
      if (shouldFail) {
        throw new TypeError('Processing failed');
      }
      return { success: true };
    };

    // Test rejection
    await expect(processAsync(true)).rejects.toThrow(TypeError);

    // Test successful execution
    const result = await processAsync(false);
    expect(result.success).toBe(true);
  });
});

// ============================================================================
// EXAMPLE 4: Test error messages
// ============================================================================

describe('Error Handling: Error Messages', () => {
  it('should have helpful error message', () => {
    const validateName = (name) => {
      if (!name) {
        throw new Error('Name is required');
      }
      if (name.length < 2) {
        throw new Error('Name must be at least 2 characters');
      }
      if (name.length > 50) {
        throw new Error('Name must not exceed 50 characters');
      }
      return true;
    };

    // Test specific error messages
    expect(() => validateName(null)).toThrow('Name is required');
    expect(() => validateName('A')).toThrow('Name must be at least 2 characters');
    expect(() => validateName('A'.repeat(51))).toThrow('Name must not exceed 50 characters');
  });

  it('should include context in error message', () => {
    const processOrder = (orderId, amount) => {
      if (amount <= 0) {
        throw new Error(`Invalid amount for order ${orderId}: ${amount}`);
      }
      return { orderId, amount };
    };

    expect(() => {
      processOrder(123, -50);
    }).toThrow('Invalid amount for order 123: -50');
  });

  it('should provide field-specific errors', () => {
    const validateUser = (user) => {
      const errors = [];

      if (!user.email) {
        errors.push('Email is required');
      }
      if (!user.password) {
        errors.push('Password is required');
      }
      if (user.password && user.password.length < 6) {
        errors.push('Password must be at least 6 characters');
      }

      if (errors.length > 0) {
        throw new Error(`Validation failed: ${errors.join(', ')}`);
      }
      return true;
    };

    expect(() => {
      validateUser({ email: '', password: 'short' });
    }).toThrow(/Validation failed/);

    expect(() => {
      validateUser({ email: '', password: 'short' });
    }).toThrow(/Email is required/);
  });
});

// ============================================================================
// EXAMPLE 5: Test error types
// ============================================================================

describe('Error Handling: Error Types', () => {
  it('should throw TypeError for wrong argument type', () => {
    const processNumber = (num) => {
      if (typeof num !== 'number') {
        throw new TypeError('Argument must be a number');
      }
      return num * 2;
    };

    expect(() => processNumber('not a number')).toThrow(TypeError);
  });

  it('should throw RangeError for invalid range', () => {
    const setAge = (age) => {
      if (age < 0 || age > 150) {
        throw new RangeError('Age must be between 0 and 150');
      }
      return age;
    };

    expect(() => setAge(-5)).toThrow(RangeError);
    expect(() => setAge(200)).toThrow(RangeError);
  });

  it('should throw SyntaxError for invalid format', () => {
    const parseJSON = (jsonString) => {
      try {
        return JSON.parse(jsonString);
      } catch (error) {
        throw new SyntaxError(`Invalid JSON: ${error.message}`);
      }
    };

    expect(() => parseJSON('not valid json')).toThrow(SyntaxError);
  });

  it('should throw custom error classes', () => {
    class NotFoundError extends Error {
      constructor(resource) {
        super(`${resource} not found`);
        this.name = 'NotFoundError';
        this.statusCode = 404;
      }
    }

    const findUser = (userId) => {
      if (userId === 999) {
        throw new NotFoundError('User');
      }
      return { id: userId };
    };

    // Test custom error type
    expect(() => findUser(999)).toThrow(NotFoundError);
  });
});

// ============================================================================
// EXAMPLE 6: Test try-catch blocks
// ============================================================================

describe('Error Handling: Try-Catch Blocks', () => {
  it('should catch and handle error gracefully', () => {
    const safeOperation = () => {
      try {
        throw new Error('Something went wrong');
      } catch (error) {
        return { success: false, error: error.message };
      }
    };

    const result = safeOperation();
    expect(result.success).toBe(false);
    expect(result.error).toBe('Something went wrong');
  });

  it('should return default value on error', () => {
    const safeDivide = (a, b) => {
      try {
        if (b === 0) throw new Error('Division by zero');
        return a / b;
      } catch (error) {
        return 0; // Default value
      }
    };

    expect(safeDivide(10, 2)).toBe(5);
    expect(safeDivide(10, 0)).toBe(0);
  });

  it('should re-throw error after logging', () => {
    const logAndThrow = () => {
      try {
        throw new Error('Original error');
      } catch (error) {
        // Log and re-throw
        throw new Error(`Caught and re-throwing: ${error.message}`);
      }
    };

    expect(() => logAndThrow()).toThrow('Caught and re-throwing');
  });
});

// ============================================================================
// EXAMPLE 7: Test error in async/await
// ============================================================================

describe('Error Handling: Async/Await Errors', () => {
  it('should catch error in async function', async () => {
    const asyncOperation = async () => {
      try {
        throw new Error('Async error');
      } catch (error) {
        return { success: false, error: error.message };
      }
    };

    const result = await asyncOperation();
    expect(result.success).toBe(false);
  });

  it('should handle multiple async errors', async () => {
    const fetchData = async (shouldFail) => {
      if (shouldFail) {
        throw new Error('Fetch failed');
      }
      return { data: 'success' };
    };

    // Test error case
    await expect(fetchData(true)).rejects.toThrow('Fetch failed');

    // Test success case
    const result = await fetchData(false);
    expect(result.data).toBe('success');
  });

  it('should catch error with proper type assertion', async () => {
    const processAsync = async () => {
      try {
        throw new Error('Processing error');
      } catch (error) {
        if (error instanceof Error) {
          return { message: error.message };
        }
        throw error;
      }
    };

    const result = await processAsync();
    expect(result.message).toBe('Processing error');
  });
});

// ============================================================================
// EXAMPLE 8: Test error recovery/retry logic
// ============================================================================

describe('Error Handling: Error Recovery', () => {
  it('should retry on error', async () => {
    let attempts = 0;

    const unreliableOperation = async () => {
      attempts++;
      if (attempts < 3) {
        throw new Error('Failed');
      }
      return { success: true, attempts };
    };

    const withRetry = async (fn, maxRetries = 5) => {
      for (let i = 0; i < maxRetries; i++) {
        try {
          return await fn();
        } catch (error) {
          if (i === maxRetries - 1) throw error;
        }
      }
    };

    const result = await withRetry(unreliableOperation);
    expect(result.success).toBe(true);
    expect(result.attempts).toBe(3);
  });

  it('should handle fallback value on error', () => {
    const getConfig = (name) => {
      const config = {
        timeout: 5000,
        retries: 3
      };

      try {
        if (!config[name]) {
          throw new Error(`Config not found: ${name}`);
        }
        return config[name];
      } catch (error) {
        // Return default fallback
        return null;
      }
    };

    expect(getConfig('timeout')).toBe(5000);
    expect(getConfig('missing')).toBeNull();
  });
});

// ============================================================================
// EXAMPLE 9: Test promise rejection handling
// ============================================================================

describe('Error Handling: Promise Rejections', () => {
  it('should handle rejected promise with .catch()', async () => {
    const failingPromise = Promise.reject(new Error('Promise rejected'));

    let caught = false;
    await failingPromise.catch(error => {
      caught = true;
      expect(error.message).toBe('Promise rejected');
    });

    expect(caught).toBe(true);
  });

  it('should handle error in promise chain', async () => {
    // กรณีสำเร็จ — data.id มีอยู่ จึงไม่ throw error
    const result = await Promise.resolve({ id: 1 })
      .then(data => {
        if (!data.id) throw new Error('ID is required');
        return { ...data, success: true };
      })
      .catch(error => ({
        success: false,
        error: error.message
      }));

    expect(result.success).toBe(true);
  });

  it('should handle Promise.all with errors', async () => {
    const promises = [
      Promise.resolve('success'),
      Promise.reject(new Error('Failed')),
      Promise.resolve('success')
    ];

    // Promise.all rejects if any promise fails
    await expect(Promise.all(promises)).rejects.toThrow('Failed');
  });

  it('should handle Promise.allSettled', async () => {
    const promises = [
      Promise.resolve('success'),
      Promise.reject(new Error('Failed')),
      Promise.resolve('success')
    ];

    const results = await Promise.allSettled(promises);

    expect(results[0].status).toBe('fulfilled');
    expect(results[1].status).toBe('rejected');
    expect(results[2].status).toBe('fulfilled');
  });
});

// ============================================================================
// EXAMPLE 10: Practical error handling - API validation
// ============================================================================

describe('Practical: API Error Handling', () => {
  it('should validate API request and throw detailed error', () => {
    const validateApiRequest = (request) => {
      if (!request) {
        throw new Error('Request object is required');
      }
      if (!request.method) {
        throw new Error('Request method is required');
      }
      if (!request.url) {
        throw new Error('Request URL is required');
      }
      if (!['GET', 'POST', 'PUT', 'DELETE'].includes(request.method)) {
        throw new Error(`Invalid HTTP method: ${request.method}`);
      }
      return true;
    };

    // Test valid request
    expect(() => {
      validateApiRequest({ method: 'GET', url: '/api/users' });
    }).not.toThrow();

    // Test missing method
    expect(() => {
      validateApiRequest({ url: '/api/users' });
    }).toThrow('Request method is required');

    // Test invalid method
    expect(() => {
      validateApiRequest({ method: 'INVALID', url: '/api/users' });
    }).toThrow(/Invalid HTTP method/);
  });

  it('should handle API response errors', async () => {
    const handleApiResponse = async (response) => {
      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }
      return response.json();
    };

    const failedResponse = {
      ok: false,
      status: 404,
      statusText: 'Not Found'
    };

    await expect(
      handleApiResponse(failedResponse)
    ).rejects.toThrow(/API error: 404 Not Found/);
  });
});

// ============================================================================
// SUMMARY: ERROR HANDLING TESTING
// ============================================================================
/*
 * KEY ASSERTIONS FOR ERROR TESTING:
 * - toThrow() - verify function throws
 * - toThrow(ErrorType) - verify error type
 * - toThrow('message') - verify error message
 * - rejects.toThrow() - verify async rejection
 * - not.toThrow() - verify no error thrown
 *
 * BEST PRACTICES:
 * 1. Test error conditions explicitly
 * 2. Verify error type (Error, TypeError, etc.)
 * 3. Check error messages are helpful
 * 4. Test both happy path and error cases
 * 5. Use specific error types when possible
 * 6. Document why error should occur
 *
 * COMMON PATTERNS:
 * - Input validation errors
 * - Async operation failures
 * - Resource not found errors
 * - Permission/authorization errors
 * - Network/timeout errors
 * - Data transformation errors
 */
