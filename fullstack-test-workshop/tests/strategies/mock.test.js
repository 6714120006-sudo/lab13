/**
 * Mock Testing Strategy Examples
 * ================================
 *
 * Mocks (Mock = การสร้างของปลอม) are used to completely replace a function or module
 * with a test double. Mocks are useful when you want to:
 * - Replace external dependencies (APIs, databases, libraries)
 * - Control exactly what a function returns
 * - Verify how many times a function was called and with what arguments
 * - Avoid side effects (like making real API calls or database queries)
 *
 * WHEN TO USE MOCKS:
 * - Testing API calls without hitting the real server
 * - Testing code that depends on external libraries
 * - Verifying that a function calls its dependencies correctly
 * - Replacing expensive operations (file I/O, database queries)
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// ============================================================================
// EXAMPLE 1: Mock a module function using vi.mock()
// ============================================================================

// We'll mock an external module (bcryptjs)
vi.mock('bcryptjs', () => ({
  default: {
    hash: vi.fn(),
    compare: vi.fn(),
    genSalt: vi.fn()
  }
}));

import bcryptjs from 'bcryptjs';
import { hashPassword, comparePassword } from '../../server/utils/helpers.js';

describe('Mock a Module Function (vi.mock)', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    vi.clearAllMocks();
  });

  it('should hash password by calling bcryptjs.hash', async () => {
    // Setup: Mock bcryptjs.hash to return a fake hash
    const fakeHash = 'hashed_password_123';
    bcryptjs.genSalt.mockResolvedValueOnce('salt123');
    bcryptjs.hash.mockResolvedValueOnce(fakeHash);

    // Execute
    const result = await hashPassword('myPassword123');

    // Assert
    expect(result).toBe(fakeHash);
    expect(bcryptjs.hash).toHaveBeenCalled();
  });

  it('should compare password by calling bcryptjs.compare', async () => {
    // Setup: Mock bcryptjs.compare to return true
    bcryptjs.compare.mockResolvedValueOnce(true);

    // Execute
    const result = await comparePassword('password123', 'hashedPassword');

    // Assert
    expect(result).toBe(true);
    expect(bcryptjs.compare).toHaveBeenCalledWith(
      'password123',
      'hashedPassword'
    );
  });
});

// ============================================================================
// EXAMPLE 2: Mock fetch API for testing API calls
// ============================================================================

describe('Mock Fetch API', () => {
  beforeEach(() => {
    // Global fetch is mocked by vitest
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should fetch user data from API', async () => {
    // Setup: Mock fetch to return a user
    const mockUser = {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com'
    };

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockUser
    });

    // Execute
    const response = await fetch('/api/users/1');
    const data = await response.json();

    // Assert
    expect(data).toEqual(mockUser);
    expect(global.fetch).toHaveBeenCalledWith('/api/users/1');
  });

  it('should handle fetch errors gracefully', async () => {
    // Setup: Mock fetch to reject with an error
    global.fetch.mockRejectedValueOnce(new Error('Network error'));

    // Execute & Assert
    await expect(fetch('/api/users/1')).rejects.toThrow('Network error');
  });

  it('should handle API error responses', async () => {
    // Setup: Mock fetch to return error response
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
      json: async () => ({ error: 'User not found' })
    });

    // Execute
    const response = await fetch('/api/users/999');
    const error = await response.json();

    // Assert
    expect(response.ok).toBe(false);
    expect(error.error).toBe('User not found');
  });
});

// ============================================================================
// EXAMPLE 3: Mock timers using vi.useFakeTimers()
// ============================================================================

describe('Mock Timers', () => {
  beforeEach(() => {
    // Use fake timers for this test suite
    vi.useFakeTimers();
  });

  afterEach(() => {
    // Restore real timers after each test
    vi.useRealTimers();
  });

  it('should call callback after delay', () => {
    // Setup: Create a mock callback
    const callback = vi.fn();
    const delay = 1000;

    // Execute: Schedule callback with timeout
    setTimeout(callback, delay);

    // Assert: Before advancing time, callback should not be called
    expect(callback).not.toHaveBeenCalled();

    // Advance time by 1000ms
    vi.advanceTimersByTime(delay);

    // Assert: Now callback should be called
    expect(callback).toHaveBeenCalled();
  });

  it('should handle multiple timers correctly', () => {
    const callback1 = vi.fn();
    const callback2 = vi.fn();

    // Schedule two callbacks
    setTimeout(callback1, 500);
    setTimeout(callback2, 1000);

    // Advance by 500ms - only first should be called
    vi.advanceTimersByTime(500);
    expect(callback1).toHaveBeenCalledTimes(1);
    expect(callback2).not.toHaveBeenCalled();

    // Advance by 500ms more - second should now be called
    vi.advanceTimersByTime(500);
    expect(callback2).toHaveBeenCalledTimes(1);
  });

  it('should handle setInterval with fake timers', () => {
    const callback = vi.fn();

    // Setup: Create an interval that fires every 500ms
    const intervalId = setInterval(callback, 500);

    // Advance by 1500ms (should call 3 times)
    vi.advanceTimersByTime(1500);
    expect(callback).toHaveBeenCalledTimes(3);

    // Clear the interval
    clearInterval(intervalId);
    vi.advanceTimersByTime(500);
    expect(callback).toHaveBeenCalledTimes(3); // Still 3, not 4
  });
});

// ============================================================================
// EXAMPLE 4: Mock return values with vi.fn().mockReturnValue()
// ============================================================================

describe('Mock Return Values', () => {
  it('should return fixed value from mocked function', () => {
    // Create a mock function
    const getUser = vi.fn();

    // Setup: Mock to always return a specific user
    const mockUser = { id: 1, name: 'Alice', role: 'admin' };
    getUser.mockReturnValue(mockUser);

    // Execute
    const result = getUser();

    // Assert
    expect(result).toEqual(mockUser);
    expect(result.role).toBe('admin');
  });

  it('should return different values on consecutive calls', () => {
    const getUserId = vi.fn();

    // Setup: Return different values on each call
    getUserId
      .mockReturnValueOnce(1)
      .mockReturnValueOnce(2)
      .mockReturnValueOnce(3);

    // Execute & Assert
    expect(getUserId()).toBe(1);
    expect(getUserId()).toBe(2);
    expect(getUserId()).toBe(3);

    // After all mocked values are exhausted, return undefined
    expect(getUserId()).toBeUndefined();
  });

  it('should return different values for different calls', () => {
    const getData = vi.fn();

    // Setup: Return value A by default, but B for specific argument
    getData.mockReturnValue({ status: 'default' });
    getData.mockReturnValueOnce({ status: 'special' });

    // Execute & Assert
    expect(getData()).toEqual({ status: 'special' });
    expect(getData()).toEqual({ status: 'default' });
    expect(getData()).toEqual({ status: 'default' });
  });
});

// ============================================================================
// EXAMPLE 5: Mock implementation with vi.fn().mockImplementation()
// ============================================================================

describe('Mock Implementation', () => {
  it('should execute custom logic in mocked function', () => {
    // Create a mock with custom implementation
    const calculateTotal = vi.fn((items) => {
      // Custom logic that's different from the real implementation
      return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    });

    // Execute
    const items = [
      { price: 100, quantity: 2 },
      { price: 50, quantity: 3 }
    ];
    const result = calculateTotal(items);

    // Assert
    expect(result).toBe(350); // (100*2) + (50*3)
    expect(calculateTotal).toHaveBeenCalledWith(items);
  });

  it('should mock implementation for async function', async () => {
    // Create async mock with custom implementation
    const fetchUser = vi.fn(async (userId) => {
      // Simulate API call with custom logic
      return {
        id: userId,
        name: `User ${userId}`,
        email: `user${userId}@example.com`
      };
    });

    // Execute
    const user = await fetchUser(42);

    // Assert
    expect(user.id).toBe(42);
    expect(user.email).toBe('user42@example.com');
  });

  it('should mock implementation that throws error', () => {
    const validateEmail = vi.fn((email) => {
      if (!email.includes('@')) {
        throw new Error('Invalid email');
      }
      return true;
    });

    // Test valid email
    expect(validateEmail('test@example.com')).toBe(true);

    // Test invalid email
    expect(() => validateEmail('invalid')).toThrow('Invalid email');
  });

  it('should use mockImplementationOnce for single call', () => {
    const process = vi.fn();

    // Setup: First call uses special implementation, others use default
    process.mockImplementationOnce((x) => x * 2);
    process.mockImplementation((x) => x + 1);

    // Execute & Assert
    expect(process(5)).toBe(10);   // First call: 5 * 2
    expect(process(5)).toBe(6);    // Second call: 5 + 1
    expect(process(5)).toBe(6);    // Third call: 5 + 1
  });
});

// ============================================================================
// EXAMPLE 6: Verify mock was called (toHaveBeenCalled, toHaveBeenCalledWith, etc.)
// ============================================================================

describe('Verify Mock Calls', () => {
  it('should verify mock was called at least once', () => {
    const notifyUser = vi.fn();

    // Execute: Call the mock
    notifyUser('user@example.com');

    // Assert: Verify it was called
    expect(notifyUser).toHaveBeenCalled();
    expect(notifyUser).toHaveBeenCalledTimes(1);
  });

  it('should verify mock was called with specific arguments', () => {
    const sendEmail = vi.fn();

    // Execute: Call with specific args
    sendEmail('recipient@example.com', 'Welcome!', { priority: 'high' });

    // Assert: Verify arguments
    expect(sendEmail).toHaveBeenCalledWith(
      'recipient@example.com',
      'Welcome!',
      { priority: 'high' }
    );
  });

  it('should verify mock was called with matching arguments', () => {
    const createOrder = vi.fn();

    // Execute: Create orders
    createOrder({ userId: 1, total: 5000 });
    createOrder({ userId: 2, total: 3000 });

    // Assert: Verify specific calls
    expect(createOrder).toHaveBeenNthCalledWith(1, { userId: 1, total: 5000 });
    expect(createOrder).toHaveBeenNthCalledWith(2, { userId: 2, total: 3000 });

    // Verify call count
    expect(createOrder).toHaveBeenCalledTimes(2);
  });

  it('should verify mock was called with expect.any()', () => {
    const processPayment = vi.fn();

    // Execute
    processPayment(1000, 'credit_card', true);

    // Assert: Verify arguments with partial matching
    expect(processPayment).toHaveBeenCalledWith(
      expect.any(Number),         // First arg is any number
      'credit_card',              // Second arg is exactly this string
      expect.any(Boolean)         // Third arg is any boolean
    );
  });

  it('should verify mock was not called', () => {
    const logError = vi.fn();

    // Execute: Don't call the mock

    // Assert
    expect(logError).not.toHaveBeenCalled();
    expect(logError).toHaveBeenCalledTimes(0);
  });

  it('should access mock call arguments', () => {
    const updateUser = vi.fn();

    // Execute
    updateUser(123, { name: 'Alice' });
    updateUser(456, { name: 'Bob' });

    // Assert: Access call arguments
    expect(updateUser.mock.calls).toHaveLength(2);
    expect(updateUser.mock.calls[0]).toEqual([123, { name: 'Alice' }]);
    expect(updateUser.mock.calls[1]).toEqual([456, { name: 'Bob' }]);
  });

  it('should access mock return values', () => {
    const getUserId = vi.fn()
      .mockReturnValueOnce(1)
      .mockReturnValueOnce(2);

    // Execute
    getUserId();
    getUserId();

    // Assert: Access return values
    expect(getUserId.mock.results).toHaveLength(2);
    expect(getUserId.mock.results[0].value).toBe(1);
    expect(getUserId.mock.results[1].value).toBe(2);
  });
});

// ============================================================================
// EXAMPLE 7: Complex mock scenario - Testing order processing
// ============================================================================

describe('Complex Mock Scenario - Order Processing', () => {
  it('should process order with multiple mocked dependencies', () => {
    // Create mocks for multiple functions
    const validateCart = vi.fn().mockReturnValue(true);
    const calculateTax = vi.fn().mockReturnValue(500);
    const processPayment = vi.fn().mockReturnValue({ success: true, transactionId: 'TXN123' });
    const sendConfirmationEmail = vi.fn();

    // Execute: Simulate order processing
    const cartValid = validateCart({ items: [] });
    const tax = calculateTax(5000);
    const paymentResult = processPayment(5500);
    sendConfirmationEmail('user@example.com', paymentResult.transactionId);

    // Assert: Verify all steps were executed correctly
    expect(validateCart).toHaveBeenCalledTimes(1);
    expect(calculateTax).toHaveBeenCalledWith(5000);
    expect(processPayment).toHaveBeenCalledWith(5500);
    expect(sendConfirmationEmail).toHaveBeenCalledWith(
      'user@example.com',
      'TXN123'
    );

    // Verify results
    expect(cartValid).toBe(true);
    expect(tax).toBe(500);
    expect(paymentResult.success).toBe(true);
  });
});

// ============================================================================
// EXAMPLE 8: Mock.restore() - Reset mocks between tests
// ============================================================================

describe('Reset Mocks Between Tests', () => {
  let mockFunction;

  beforeEach(() => {
    mockFunction = vi.fn().mockReturnValue(42);
  });

  it('first test - mock has call history', () => {
    mockFunction();
    expect(mockFunction).toHaveBeenCalledTimes(1);
  });

  it('second test - mock is reset (no call history)', () => {
    // Thanks to vi.clearAllMocks() in beforeEach, this starts fresh
    expect(mockFunction).toHaveBeenCalledTimes(0);
  });
});
