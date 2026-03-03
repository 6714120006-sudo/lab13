/**
 * Test Fixtures Strategy Examples
 * ================================
 *
 * Fixtures (Fixture = อุปกรณ์การทดลอง) are reusable test data and setup functions.
 * They eliminate code duplication and make tests more maintainable.
 *
 * Fixtures provide:
 * - Reusable test data (products, users, orders, etc.)
 * - Factory functions to create consistent test objects
 * - Setup (beforeEach) and teardown (afterEach) logic
 * - Shared data across multiple tests
 *
 * BENEFITS OF FIXTURES:
 * - DRY: Don't repeat test data across multiple tests
 * - Maintainability: Change test data in one place
 * - Clarity: Test intent is clear without data setup noise
 * - Consistency: All tests use same data format
 * - Isolation: Each test starts with fresh data
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as validators from '../../server/utils/validators.js';
import * as helpers from '../../server/utils/helpers.js';
import * as store from '../../server/data/store.js';

// ============================================================================
// EXAMPLE 1: Define reusable test data (basic fixtures)
// ============================================================================

describe('Basic Fixtures - Reusable Test Data', () => {
  // Define fixture objects at describe block level
  // These can be used by multiple tests
  const fixtures = {
    validUser: {
      email: 'alice@example.com',
      password: 'SecurePassword123',
      name: 'Alice Johnson'
    },
    validProduct: {
      id: 1,
      name: 'Gaming Laptop',
      price: 45000,
      description: 'High-performance laptop for gaming'
    },
    cartItems: [
      { productId: 1, name: 'Laptop', price: 35000, quantity: 1 },
      { productId: 2, name: 'Mouse', price: 590, quantity: 2 },
      { productId: 3, name: 'Keyboard', price: 1490, quantity: 1 }
    ],
    validCoupon: 'SAVE20',
    invalidCoupon: 'INVALID123'
  };

  it('should validate user email using fixture', () => {
    // Use fixture data instead of hardcoding
    const isValid = validators.isValidEmail(fixtures.validUser.email);
    expect(isValid).toBe(true);
  });

  it('should validate user password using fixture', () => {
    const isValid = validators.isValidPassword(fixtures.validUser.password);
    expect(isValid).toBe(true);
  });

  it('should validate user name using fixture', () => {
    const isValid = validators.isValidName(fixtures.validUser.name);
    expect(isValid).toBe(true);
  });

  it('should calculate total from cart items fixture', () => {
    const total = validators.calculateTotal(fixtures.cartItems);
    // Expected: (35000*1) + (590*2) + (1490*1) = 37670
    expect(total).toBe(37670);
  });

  it('should format currency with fixture amount', () => {
    const formatted = validators.formatCurrency(fixtures.validProduct.price);
    expect(formatted).toContain('฿');
    expect(formatted).toContain('45');
  });
});

// ============================================================================
// EXAMPLE 2: Factory functions for creating test objects
// ============================================================================

describe('Factory Functions - Create Dynamic Test Data', () => {
  // Factory function to create a user
  const createTestUser = (overrides = {}) => {
    return {
      id: 1,
      email: 'test@example.com',
      name: 'Test User',
      password: 'password123',
      createdAt: new Date().toISOString(),
      ...overrides // Allow overriding defaults
    };
  };

  // Factory function to create a product
  const createTestProduct = (overrides = {}) => {
    return {
      id: Math.floor(Math.random() * 1000),
      name: 'Test Product',
      price: 1000,
      description: 'A test product',
      inStock: true,
      ...overrides
    };
  };

  // Factory function to create cart item
  const createCartItem = (overrides = {}) => {
    return {
      productId: 1,
      name: 'Test Item',
      price: 500,
      quantity: 1,
      ...overrides
    };
  };

  // Factory function to create order
  const createTestOrder = (overrides = {}) => {
    return {
      id: Math.floor(Math.random() * 100000),
      userId: 1,
      items: [createCartItem()],
      subtotal: 500,
      discount: 0,
      total: 500,
      status: 'pending',
      createdAt: new Date().toISOString(),
      ...overrides
    };
  };

  it('should create default test user', () => {
    const user = createTestUser();
    expect(user.email).toBe('test@example.com');
    expect(user.name).toBe('Test User');
  });

  it('should create user with custom email', () => {
    const user = createTestUser({ email: 'alice@example.com' });
    expect(user.email).toBe('alice@example.com');
    expect(user.name).toBe('Test User'); // Default still applies
  });

  it('should create multiple users with different data', () => {
    const user1 = createTestUser({ id: 1, name: 'Alice' });
    const user2 = createTestUser({ id: 2, name: 'Bob' });

    expect(user1.name).toBe('Alice');
    expect(user2.name).toBe('Bob');
    expect(user1.id).not.toBe(user2.id);
  });

  it('should create product with custom price', () => {
    const product = createTestProduct({ price: 45000, name: 'Laptop' });
    expect(product.name).toBe('Laptop');
    expect(product.price).toBe(45000);
  });

  it('should create out of stock product', () => {
    const product = createTestProduct({ inStock: false });
    expect(product.inStock).toBe(false);
  });

  it('should create order with multiple items', () => {
    const order = createTestOrder({
      items: [
        createCartItem({ productId: 1, price: 1000, quantity: 2 }),
        createCartItem({ productId: 2, price: 500, quantity: 1 })
      ],
      total: 2500
    });

    expect(order.items).toHaveLength(2);
    expect(order.total).toBe(2500);
  });
});

// ============================================================================
// EXAMPLE 3: beforeEach to setup fixtures
// ============================================================================

describe('Setup with beforeEach', () => {
  let testUser;
  let testProducts;
  let testCart;

  beforeEach(() => {
    // Setup common test data before each test
    testUser = {
      id: 1,
      email: 'john@example.com',
      name: 'John Doe',
      role: 'customer'
    };

    testProducts = [
      { id: 1, name: 'Product A', price: 1000, stock: 10 },
      { id: 2, name: 'Product B', price: 2000, stock: 5 },
      { id: 3, name: 'Product C', price: 1500, stock: 0 }
    ];

    testCart = {
      userId: testUser.id,
      items: [
        { productId: 1, name: 'Product A', price: 1000, quantity: 2 }
      ],
      total: 2000
    };
  });

  it('first test - uses setup data', () => {
    // All test data is ready to use
    expect(testUser.email).toBe('john@example.com');
    expect(testCart.total).toBe(2000);
  });

  it('second test - gets fresh copy of setup data', () => {
    // Each test gets fresh data from beforeEach
    expect(testUser.name).toBe('John Doe');

    // Modifying data in this test...
    testUser.name = 'Modified Name';
  });

  it('third test - data is still original', () => {
    // Changes from previous test don't affect this one
    // because beforeEach ran again
    expect(testUser.name).toBe('John Doe');
  });
});

// ============================================================================
// EXAMPLE 4: afterEach to cleanup
// ============================================================================

describe('Cleanup with afterEach', () => {
  let mockData;

  beforeEach(() => {
    // Setup test data
    mockData = {
      users: [],
      products: [],
      orders: []
    };
    console.log('Setting up test...');
  });

  afterEach(() => {
    // Cleanup after each test
    mockData = null;
    console.log('Cleaning up test...');
  });

  it('first test', () => {
    mockData.users.push({ id: 1 });
    expect(mockData.users).toHaveLength(1);
  });

  it('second test - cleaned up from previous test', () => {
    // mockData.users is empty because afterEach cleared it
    // and beforeEach created fresh data
    expect(mockData.users).toHaveLength(0);
  });
});

// ============================================================================
// EXAMPLE 5: Shared fixtures across describe blocks
// ============================================================================

// Create shared fixtures at test file level
const sharedFixtures = {
  users: [
    { id: 1, email: 'user1@example.com', name: 'User One' },
    { id: 2, email: 'user2@example.com', name: 'User Two' },
    { id: 3, email: 'user3@example.com', name: 'User Three' }
  ],
  products: [
    { id: 1, name: 'Product 1', price: 1000 },
    { id: 2, name: 'Product 2', price: 2000 },
    { id: 3, name: 'Product 3', price: 3000 }
  ],
  validCouponCodes: ['SAVE10', 'SAVE20', 'SAVE30'],
  invalidCouponCodes: ['INVALID', 'EXPIRED', 'FAKE']
};

describe('User Validation Tests (shared fixtures)', () => {
  it('should validate first user email', () => {
    const user = sharedFixtures.users[0];
    const isValid = validators.isValidEmail(user.email);
    expect(isValid).toBe(true);
  });

  it('should validate third user name', () => {
    const user = sharedFixtures.users[2];
    const isValid = validators.isValidName(user.name);
    expect(isValid).toBe(true);
  });
});

describe('Product Tests (shared fixtures)', () => {
  it('should format first product price', () => {
    const product = sharedFixtures.products[0];
    const formatted = validators.formatCurrency(product.price);
    expect(formatted).toContain('฿');
  });

  it('should validate all products have valid IDs', () => {
    sharedFixtures.products.forEach(product => {
      const isValid = validators.isValidProductId(product.id);
      expect(isValid).toBe(true);
    });
  });
});

// ============================================================================
// EXAMPLE 6: Complex fixture setup
// ============================================================================

describe('Complex Fixture Setup', () => {
  // Complex factory with relationships
  const createCompleteOrder = (userId, items) => {
    const subtotal = validators.calculateTotal(items);
    const discount = helpers.calculateDiscount(subtotal, 'SAVE10');

    return {
      id: helpers.generateOrderId(),
      userId,
      items,
      subtotal,
      discount,
      total: subtotal - discount,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
  };

  beforeEach(() => {
    // Setup complex fixtures with relationships
  });

  it('should create order with calculated totals', () => {
    const cartItems = [
      { productId: 1, name: 'Laptop', price: 35000, quantity: 1 },
      { productId: 2, name: 'Mouse', price: 590, quantity: 2 }
    ];

    const order = createCompleteOrder(1, cartItems);

    // Verify calculations
    expect(order.subtotal).toBe(36180);
    expect(order.discount).toBeGreaterThan(0);
    expect(order.total).toBe(order.subtotal - order.discount);
    expect(order.id).toMatch(/^ORD-\d{5}$/);
  });
});

// ============================================================================
// EXAMPLE 7: Fixture utilities - helper functions
// ============================================================================

describe('Fixture Utilities', () => {
  // Utility to create multiple items
  const createMultipleUsers = (count, template = {}) => {
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      email: `user${i + 1}@example.com`,
      name: `User ${i + 1}`,
      ...template
    }));
  };

  // Utility to create product variants
  const createProductVariants = (baseName, count, priceIncrement = 1000) => {
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      name: `${baseName} - Variant ${i + 1}`,
      price: 1000 + i * priceIncrement,
      variants: {
        color: ['Black', 'White', 'Silver'][i % 3],
        size: ['S', 'M', 'L'][i % 3]
      }
    }));
  };

  it('should create multiple users with factory', () => {
    const users = createMultipleUsers(5);
    expect(users).toHaveLength(5);
    expect(users[0].email).toBe('user1@example.com');
    expect(users[4].email).toBe('user5@example.com');
  });

  it('should create product variants', () => {
    const variants = createProductVariants('Laptop', 3);
    expect(variants).toHaveLength(3);
    expect(variants[0].name).toContain('Laptop');
    expect(variants[1].price).toBeGreaterThan(variants[0].price);
  });

  it('should create multiple users with custom role', () => {
    const admins = createMultipleUsers(3, { role: 'admin' });
    admins.forEach(admin => {
      expect(admin.role).toBe('admin');
    });
  });
});

// ============================================================================
// EXAMPLE 8: Fixture composition
// ============================================================================

describe('Fixture Composition', () => {
  // Build complex objects from simpler fixtures
  const createFullUserProfile = () => {
    const user = {
      id: 1,
      email: 'john@example.com',
      name: 'John Doe'
    };

    const address = {
      street: '123 Main St',
      city: 'Bangkok',
      country: 'Thailand',
      zipCode: '10110'
    };

    const preferences = {
      language: 'th',
      theme: 'dark',
      notifications: true
    };

    return {
      user,
      address,
      preferences,
      createdAt: new Date().toISOString()
    };
  };

  it('should access nested fixture data', () => {
    const profile = createFullUserProfile();

    expect(profile.user.email).toBe('john@example.com');
    expect(profile.address.city).toBe('Bangkok');
    expect(profile.preferences.language).toBe('th');
  });
});

// ============================================================================
// SUMMARY: TEST FIXTURES BEST PRACTICES
// ============================================================================
/*
 * FIXTURE ORGANIZATION:
 * 1. Simple data: Define at test file level
 * 2. Factory functions: Create for complex objects
 * 3. beforeEach: Setup data needed by multiple tests
 * 4. afterEach: Clean up resources (if needed)
 *
 * NAMING CONVENTIONS:
 * - createTestXxx: Factory function (createTestUser, createTestProduct)
 * - testXxx: Instance variable (testUser, testProducts)
 * - fixtures: Object containing static test data
 *
 * BENEFITS:
 * ✓ Less duplication - write data once, use everywhere
 * ✓ Easier maintenance - change data in one place
 * ✓ Better readability - test intent is clear
 * ✓ Consistency - all tests use same format
 * ✓ Faster test writing - reuse existing fixtures
 *
 * ANTI-PATTERNS:
 * ✗ Creating new data in every test (duplication)
 * ✗ Hardcoding magic strings (maintainability issue)
 * ✗ Tests dependent on other tests' data (isolation issue)
 * ✗ Shared mutable state between tests (side effects)
 */
