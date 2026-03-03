/**
 * Stub Testing Strategy Examples
 * ===============================
 *
 * Stubs (Stub = เสาไม้) are similar to mocks, but simpler - they provide fixed responses
 * without checking how they're called. Stubs are useful when you want to:
 * - Replace a function with a hardcoded response
 * - Eliminate external dependencies (API calls, file system, network)
 * - Control side effects without verifying calls
 * - Speed up tests by avoiding expensive operations
 *
 * KEY DIFFERENCE BETWEEN MOCK AND STUB:
 * - Mock: Complete replacement that tracks all interactions (calls, arguments, etc.)
 * - Stub: Simple replacement that just returns a value, doesn't track interactions
 *
 * WHEN TO USE STUBS:
 * - When you only care about the return value, not how it was called
 * - To simplify test setup
 * - To replace external I/O operations (database, API, file system)
 * - When you want lightweight test doubles
 *
 * USE MOCKS when you need to verify: "Was this function called?"
 * USE STUBS when you only need: "What should this function return?"
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import * as store from '../../server/data/store.js';
import * as helpers from '../../server/utils/helpers.js';

// ============================================================================
// EXAMPLE 1: Stub a function to return fixed data
// ============================================================================

describe('Stub Function with Fixed Data', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should use stubbed product data instead of real data', () => {
    // Create a stub for getProducts that returns fixed test data
    const stubProducts = [
      { id: 1, name: 'Test Laptop', price: 30000 },
      { id: 2, name: 'Test Mouse', price: 500 }
    ];

    // Stub the function
    vi.spyOn(store, 'getProducts').mockReturnValue(stubProducts);

    // Execute: Get products (will use stub)
    const products = store.getProducts();

    // Assert
    expect(products).toHaveLength(2);
    expect(products[0].name).toBe('Test Laptop');
  });

  it('should stub searchProducts to return filtered results', () => {
    const stubResults = [
      { id: 1, name: 'Gaming Laptop', price: 50000 }
    ];

    // Stub search function
    vi.spyOn(store, 'searchProducts').mockReturnValue(stubResults);

    // Execute
    const results = store.searchProducts('gaming');

    // Assert
    expect(results).toHaveLength(1);
    expect(results[0].name).toContain('Gaming');
  });
});

// ============================================================================
// EXAMPLE 2: Stub external dependency (e.g., bcryptjs)
// ============================================================================

describe('Stub External Dependency', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should stub bcryptjs to skip expensive hashing', async () => {
    // The real bcryptjs.hash is slow because it uses key derivation functions
    // Stub it to return immediately with fake hash
    vi.mock('bcryptjs', () => ({
      default: {
        hash: vi.fn().mockResolvedValue('$2a$10$stubbed_hash'),
        genSalt: vi.fn().mockResolvedValue('stubSalt')
      }
    }));

    // This demonstrates why stubs are useful:
    // Real password hashing can take 100-200ms
    // Stubbed version returns instantly
    // Perfect for unit tests where we don't care about actual hashing

    const bcryptjs = await import('bcryptjs');
    const hash = await bcryptjs.default.hash('password123', 'salt');
    expect(hash).toBe('$2a$10$stubbed_hash');
  });
});

// ============================================================================
// EXAMPLE 3: Stub environment variables
// ============================================================================

describe('Stub Environment Variables', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    // Save original environment
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    // Restore original environment
    process.env = originalEnv;
  });

  it('should use stubbed environment variables', () => {
    // Stub environment variables
    process.env.NODE_ENV = 'test';
    process.env.API_URL = 'http://test-api.local';
    process.env.API_KEY = 'test-key-12345';

    // Execute: Use environment variables
    const apiUrl = process.env.API_URL;
    const environment = process.env.NODE_ENV;

    // Assert
    expect(apiUrl).toBe('http://test-api.local');
    expect(environment).toBe('test');
  });

  it('should handle missing environment variables gracefully', () => {
    // Stub: Don't set variable
    delete process.env.MISSING_VAR;

    // Execute
    const value = process.env.MISSING_VAR;

    // Assert
    expect(value).toBeUndefined();
  });
});

// ============================================================================
// EXAMPLE 4: Stub Date.now() for consistent timestamps
// ============================================================================

describe('Stub Date.now() for Timestamps', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should create order with stubbed timestamp', () => {
    // Set fake time to a specific date
    const fakeTime = new Date('2024-01-15T10:30:00Z').getTime();
    vi.setSystemTime(new Date(fakeTime));

    // Stub Date.now() - it will always return our fake time
    const nowStub = vi.spyOn(Date, 'now').mockReturnValue(fakeTime);

    // Execute: Create something with timestamp
    const timestamp = Date.now();
    const isoString = new Date(timestamp).toISOString();

    // Assert
    expect(timestamp).toBe(fakeTime);
    expect(isoString).toBe('2024-01-15T10:30:00.000Z');
    expect(nowStub).toHaveBeenCalled();
  });

  it('should verify all orders have same timestamp', () => {
    const fixedTime = new Date('2024-02-01T14:00:00Z').getTime();
    vi.setSystemTime(new Date(fixedTime));

    // Execute: Create multiple "orders" with timestamps
    const orders = [
      { id: 1, createdAt: new Date().toISOString() },
      { id: 2, createdAt: new Date().toISOString() },
      { id: 3, createdAt: new Date().toISOString() }
    ];

    // Assert: All have same timestamp because time is stubbed
    const allSame = orders.every(o => o.createdAt === orders[0].createdAt);
    expect(allSame).toBe(true);
  });
});

// ============================================================================
// EXAMPLE 5: Stub database/store functions
// ============================================================================

describe('Stub Database Operations', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should stub user creation in database', () => {
    // Instead of actually creating in store, return a fake user
    const stubUser = {
      id: 999,
      email: 'test@example.com',
      name: 'Test User',
      createdAt: '2024-01-15T10:00:00Z'
    };

    vi.spyOn(store, 'createUser').mockReturnValue(stubUser);

    // Execute
    const user = store.createUser({
      email: 'test@example.com',
      name: 'Test User'
    });

    // Assert
    expect(user.id).toBe(999);
    expect(user.email).toBe('test@example.com');
  });

  it('should stub cart operations', () => {
    // Stub empty cart
    const stubCart = { items: [] };
    vi.spyOn(store, 'getCart').mockReturnValue(stubCart);

    // Execute
    const cart = store.getCart(1);

    // Assert
    expect(cart.items).toHaveLength(0);
  });

  it('should stub multiple store operations together', () => {
    // Stub multiple functions to work together
    const stubProduct = { id: 1, name: 'Stub Product', price: 1000 };
    const stubCart = {
      items: [
        { productId: 1, name: 'Stub Product', price: 1000, quantity: 2 }
      ]
    };

    vi.spyOn(store, 'getProductById').mockReturnValue(stubProduct);
    vi.spyOn(store, 'getCart').mockReturnValue(stubCart);

    // Execute
    const product = store.getProductById(1);
    const cart = store.getCart(1);

    // Assert
    expect(product.price).toBe(1000);
    expect(cart.items[0].productId).toBe(1);
    expect(cart.items[0].quantity).toBe(2);
  });
});

// ============================================================================
// EXAMPLE 6: Stub complex objects and their methods
// ============================================================================

describe('Stub Complex Objects', () => {
  it('should stub request object properties', () => {
    // In API testing, we often need to stub request objects
    const stubRequest = {
      method: 'POST',
      path: '/api/users',
      headers: { 'Content-Type': 'application/json' },
      body: { email: 'user@example.com' },
      user: { id: 123, role: 'admin' }
    };

    // Stub JSON method on response
    const stubResponse = {
      status: 200,
      json: () => ({ success: true, id: 1 })
    };

    // Execute: Simulate middleware/handler
    const statusCode = stubResponse.status;
    const responseData = stubResponse.json();

    // Assert
    expect(statusCode).toBe(200);
    expect(responseData.success).toBe(true);
  });

  it('should stub nested object properties', () => {
    // Stub a complex user object
    const stubUser = {
      id: 1,
      profile: {
        firstName: 'John',
        lastName: 'Doe',
        preferences: {
          language: 'th',
          theme: 'dark'
        }
      },
      address: {
        street: '123 Test St',
        city: 'Bangkok',
        country: 'Thailand'
      }
    };

    // Execute: Access nested properties
    const language = stubUser.profile.preferences.language;
    const city = stubUser.address.city;

    // Assert
    expect(language).toBe('th');
    expect(city).toBe('Bangkok');
  });
});

// ============================================================================
// EXAMPLE 7: Stub function chain (fluent interface)
// ============================================================================

describe('Stub Function Chains', () => {
  it('should stub chainable/fluent functions', () => {
    // Stub a query builder pattern (like database query builders)
    const stubQuery = {
      where: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      orderBy: vi.fn().mockReturnThis(),
      limit: vi.fn().mockReturnThis(),
      execute: vi.fn().mockResolvedValue([
        { id: 1, name: 'Product 1' },
        { id: 2, name: 'Product 2' }
      ])
    };

    // Execute: Chain methods
    const result = stubQuery
      .where({ category: 'electronics' })
      .select(['id', 'name'])
      .orderBy('price')
      .limit(10);

    expect(result).toBe(stubQuery); // Chainable
  });
});

// ============================================================================
// EXAMPLE 8: Practical example - Stub API response
// ============================================================================

describe('Practical: Stub API Response', () => {
  it('should stub product API response structure', () => {
    // Stub realistic API response structure
    const stubApiResponse = {
      success: true,
      data: {
        products: [
          {
            id: 1,
            name: 'Laptop Pro',
            price: 45000,
            currency: 'THB',
            description: 'High-performance laptop',
            inStock: true,
            rating: 4.5,
            reviews: 128
          },
          {
            id: 2,
            name: 'Wireless Mouse',
            price: 590,
            currency: 'THB',
            description: 'Ergonomic wireless mouse',
            inStock: true,
            rating: 4.2,
            reviews: 56
          }
        ],
        pagination: {
          page: 1,
          pageSize: 2,
          total: 100,
          pages: 50
        }
      },
      timestamp: '2024-01-15T10:30:00Z'
    };

    // Execute: Validate stub structure
    expect(stubApiResponse.success).toBe(true);
    expect(stubApiResponse.data.products).toHaveLength(2);
    expect(stubApiResponse.data.pagination.total).toBe(100);

    // Verify we can access deeply nested properties
    const firstProduct = stubApiResponse.data.products[0];
    expect(firstProduct.name).toBe('Laptop Pro');
    expect(firstProduct.rating).toBe(4.5);
  });

  it('should stub error API response', () => {
    // Stub error response
    const stubErrorResponse = {
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Invalid request parameters',
        details: [
          { field: 'email', message: 'Invalid email format' },
          { field: 'password', message: 'Password too short' }
        ]
      },
      timestamp: '2024-01-15T10:30:00Z'
    };

    // Execute
    expect(stubErrorResponse.success).toBe(false);
    expect(stubErrorResponse.error.code).toBe('VALIDATION_ERROR');
    expect(stubErrorResponse.error.details).toHaveLength(2);
  });
});

// ============================================================================
// SUMMARY: STUB VS MOCK
// ============================================================================
/*
 * STUB CHARACTERISTICS:
 * - Simple: Returns a value or fixed response
 * - Doesn't track calls or arguments
 * - Fast test execution
 * - Suitable for isolating code under test
 *
 * MOCK CHARACTERISTICS:
 * - Complex: Tracks all interactions
 * - Records calls, arguments, and return values
 * - Can verify interaction patterns
 * - More overhead but more information
 *
 * CHOOSE STUB WHEN:
 * ✓ You only care about the return value
 * ✓ Testing business logic, not integration
 * ✓ Avoiding side effects
 * ✓ You want simple test setup
 *
 * CHOOSE MOCK WHEN:
 * ✓ You need to verify function was called
 * ✓ Arguments matter for the test
 * ✓ Call count matters
 * ✓ Testing contracts between components
 */
