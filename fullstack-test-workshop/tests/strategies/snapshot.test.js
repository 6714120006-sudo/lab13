/**
 * Snapshot Testing Strategy Examples
 * ==================================
 *
 * Snapshots (Snapshot = สำเนาที่บันทึกไว้) capture the output of code at a point in time
 * and store it. Future test runs compare current output against the stored snapshot.
 *
 * Snapshots are useful for:
 * - Capturing complex object structures
 * - API response formats
 * - Generated output (HTML, JSON, formatted strings)
 * - Detecting unintended changes
 *
 * HOW SNAPSHOTS WORK:
 * 1. First run: Snapshot created and stored in __snapshots__ directory
 * 2. Subsequent runs: Current output compared to stored snapshot
 * 3. If different: Test fails (either update snapshot or fix the code)
 * 4. You review changes to decide: intentional or bug?
 *
 * WHEN TO USE SNAPSHOTS:
 * ✓ Testing complex object structures
 * ✓ API response formats
 * ✓ Generated output format
 * ✓ Component rendering (in UI frameworks)
 *
 * WHEN NOT TO USE SNAPSHOTS:
 * ✗ Values that change frequently (timestamps, IDs)
 * ✗ Performance tests
 * ✗ Boolean/simple assertions (use explicit checks)
 * ✗ Dynamic generated data
 */

import { describe, it, expect } from 'vitest';
import * as validators from '../../server/utils/validators.js';
import * as helpers from '../../server/utils/helpers.js';

// ============================================================================
// EXAMPLE 1: Snapshot of product data structure
// ============================================================================

describe('Snapshot: Product Data Structure', () => {
  it('should match product snapshot', () => {
    const product = {
      id: 1,
      name: 'Laptop Pro',
      price: 45000,
      currency: 'THB',
      description: 'High-performance laptop for developers',
      inStock: true,
      rating: 4.5,
      reviews: 128,
      tags: ['laptop', 'electronics', 'computers'],
      variants: [
        { sku: 'LPT-001-BLK', color: 'Black', size: '13"' },
        { sku: 'LPT-001-SLV', color: 'Silver', size: '13"' }
      ],
      metadata: {
        created: '2024-01-15T10:00:00Z',
        updated: '2024-02-01T15:30:00Z',
        category: 'Electronics'
      }
    };

    // Snapshot captures entire object structure
    expect(product).toMatchSnapshot();
  });

  it('should match multiple products snapshot', () => {
    const products = [
      {
        id: 1,
        name: 'Laptop',
        price: 35000,
        description: 'Powerful laptop for development'
      },
      {
        id: 2,
        name: 'Mouse',
        price: 590,
        description: 'Ergonomic wireless mouse'
      },
      {
        id: 3,
        name: 'Keyboard',
        price: 1490,
        description: 'Mechanical keyboard with RGB'
      }
    ];

    expect(products).toMatchSnapshot();
  });
});

// ============================================================================
// EXAMPLE 2: Snapshot of API response format
// ============================================================================

describe('Snapshot: API Response Format', () => {
  it('should match successful API response structure', () => {
    const apiResponse = {
      success: true,
      data: {
        products: [
          {
            id: 1,
            name: 'Product 1',
            price: 1000
          },
          {
            id: 2,
            name: 'Product 2',
            price: 2000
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

    // NOTE: Timestamps are a problem with snapshots!
    // See Example 5 for how to handle this
    expect(apiResponse).toMatchSnapshot();
  });

  it('should match error API response structure', () => {
    const errorResponse = {
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: [
          {
            field: 'email',
            message: 'Invalid email format',
            value: 'not-an-email'
          },
          {
            field: 'password',
            message: 'Password must be at least 6 characters',
            value: '12345'
          }
        ]
      }
    };

    expect(errorResponse).toMatchSnapshot();
  });

  it('should match paginated response structure', () => {
    const paginatedResponse = {
      data: [
        { id: 1, name: 'Item 1' },
        { id: 2, name: 'Item 2' },
        { id: 3, name: 'Item 3' }
      ],
      page: 1,
      limit: 10,
      total: 25,
      pages: 3,
      hasNextPage: true,
      hasPrevPage: false
    };

    expect(paginatedResponse).toMatchSnapshot();
  });
});

// ============================================================================
// EXAMPLE 3: Snapshot of formatted currency output
// ============================================================================

describe('Snapshot: Formatted Currency Output', () => {
  it('should match currency format snapshot', () => {
    const amounts = [
      validators.formatCurrency(1000),
      validators.formatCurrency(5500),
      validators.formatCurrency(45000),
      validators.formatCurrency(999999),
      validators.formatCurrency(0)
    ];

    // Snapshot captures all formatting variations
    expect(amounts).toMatchSnapshot();
  });

  it('should match formatted currency with different amounts', () => {
    const priceList = {
      budget: validators.formatCurrency(500),
      midRange: validators.formatCurrency(5000),
      premium: validators.formatCurrency(50000),
      luxury: validators.formatCurrency(500000)
    };

    expect(priceList).toMatchSnapshot();
  });
});

// ============================================================================
// EXAMPLE 4: Snapshot of sanitized input
// ============================================================================

describe('Snapshot: Sanitized Input Output', () => {
  it('should match sanitization snapshot', () => {
    const inputs = [
      validators.sanitizeInput('<script>alert("xss")</script>'),
      validators.sanitizeInput('"quoted" and \'single\''),
      validators.sanitizeInput('<div>HTML Content</div>'),
      validators.sanitizeInput('  spaces  preserved  '),
      validators.sanitizeInput('a&b&c')
    ];

    // Snapshot shows how each malicious input is escaped
    expect(inputs).toMatchSnapshot();
  });

  it('should match HTML escape snapshot', () => {
    const output = {
      xssAttempt: validators.sanitizeInput('<img src=x onerror="alert(1)">'),
      sqlInjection: validators.sanitizeInput("'; DROP TABLE users; --"),
      htmlContent: validators.sanitizeInput('<p>Hello <strong>World</strong></p>'),
      entities: validators.sanitizeInput('&lt;tag&gt;')
    };

    expect(output).toMatchSnapshot();
  });
});

// ============================================================================
// EXAMPLE 5: Handling dynamic data in snapshots
// ============================================================================

describe('Snapshot: Handling Dynamic Data', () => {
  it('should match order structure with dynamic timestamp', () => {
    const order = {
      id: 'ORD-12345',
      userId: 1,
      items: [
        { productId: 1, quantity: 2, price: 1000 }
      ],
      total: 2000,
      // PROBLEM: Timestamp changes every test run!
      // Solution: Use snapshot.expect with object matching
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Instead of snapshot(), we could use expect() with matchers
    expect({
      ...order,
      // Override dynamic fields with matchers
      createdAt: expect.any(String),
      updatedAt: expect.any(String)
    }).toMatchSnapshot();
  });

  it('should match data excluding dynamic fields', () => {
    const response = {
      success: true,
      data: {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com'
      },
      // Instead of snapshotting timestamp, handle separately
      timestamp: new Date().toISOString()
    };

    // Snapshot only the stable part
    expect(response.data).toMatchSnapshot();

    // Verify timestamp exists but don't snapshot it
    expect(response.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}/);
  });
});

// ============================================================================
// EXAMPLE 6: Inline snapshots
// ============================================================================

describe('Snapshot: Inline Snapshots', () => {
  it('should validate email with inline snapshot', () => {
    const validEmail = validators.isValidEmail('test@example.com');

    // Inline snapshot (stored in test file, not separate file)
    expect(validEmail).toMatchInlineSnapshot(`true`);
  });

  it('should format currency with inline snapshot', () => {
    const formatted = validators.formatCurrency(5000);

    // Inline snapshot shows exact expected output
    expect(formatted).toMatchInlineSnapshot(`"฿5,000"`);
  });

  it('should sanitize input with inline snapshot', () => {
    const sanitized = validators.sanitizeInput('<script>alert("xss")</script>');

    expect(sanitized).toMatchInlineSnapshot(
      `"&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;"`
    );
  });

  it('should calculate total with inline snapshot', () => {
    const items = [
      { price: 1000, quantity: 2 },
      { price: 500, quantity: 1 }
    ];
    const total = validators.calculateTotal(items);

    expect(total).toMatchInlineSnapshot(`2500`);
  });
});

// ============================================================================
// EXAMPLE 7: When to use vs not use snapshots
// ============================================================================

describe('Snapshot: When to Use and When NOT to Use', () => {
  it('✓ USE: Complex nested data structure', () => {
    // GOOD: Complex structure that's hard to verify manually
    const complexData = {
      user: {
        id: 1,
        profile: {
          firstName: 'John',
          lastName: 'Doe',
          preferences: {
            theme: 'dark',
            language: 'en'
          }
        },
        roles: ['admin', 'moderator'],
        metadata: {
          created: '2024-01-15T10:00:00Z',
          lastLogin: '2024-02-01T15:30:00Z'
        }
      }
    };

    expect(complexData).toMatchSnapshot();
  });

  it('✗ DON\'T USE: Boolean values (use explicit assertions)', () => {
    const isValid = validators.isValidEmail('test@example.com');

    // BAD: Snapshot for simple boolean
    // expect(isValid).toMatchSnapshot(); // DON'T DO THIS

    // GOOD: Use explicit assertion
    expect(isValid).toBe(true);
  });

  it('✗ DON\'T USE: Timestamp/ID that changes each run', () => {
    const orderId = helpers.generateOrderId();

    // BAD: Snapshot for generated ID (different every run)
    // expect(orderId).toMatchSnapshot(); // DON'T DO THIS

    // GOOD: Test format/pattern instead
    expect(orderId).toMatch(/^ORD-\d{5}$/);
  });

  it('✓ USE: API response structure', () => {
    // GOOD: Response format is relatively stable
    const userApiResponse = {
      id: 1,
      email: 'user@example.com',
      name: 'John Doe',
      role: 'customer',
      status: 'active'
    };

    expect(userApiResponse).toMatchSnapshot();
  });

  it('✓ USE: Formatted output', () => {
    // GOOD: Formatting changes are caught by snapshot
    const formatted = validators.formatCurrency(5000);

    expect(formatted).toMatchSnapshot();
  });

  it('✗ DON\'T USE: Performance metrics (changes by system)', () => {
    const startTime = Date.now();
    // ... some operation ...
    const endTime = Date.now();
    const duration = endTime - startTime;

    // BAD: Timing varies by system
    // expect(duration).toMatchSnapshot(); // DON'T DO THIS

    // GOOD: Test that it's within acceptable range
    expect(duration).toBeLessThan(1000); // Should complete in < 1 second
  });
});

// ============================================================================
// EXAMPLE 8: Snapshot testing with multiple variants
// ============================================================================

describe('Snapshot: Multiple Variants', () => {
  // Test data with different variations
  const testCases = [
    {
      name: 'Basic product',
      product: {
        id: 1,
        name: 'Basic Item',
        price: 100
      }
    },
    {
      name: 'Product with description',
      product: {
        id: 2,
        name: 'Premium Item',
        price: 5000,
        description: 'High-quality product'
      }
    },
    {
      name: 'Product with tags',
      product: {
        id: 3,
        name: 'Featured Item',
        price: 2500,
        tags: ['new', 'featured', 'sale']
      }
    }
  ];

  testCases.forEach(({ name, product }) => {
    it(`should match snapshot: ${name}`, () => {
      expect(product).toMatchSnapshot();
    });
  });
});

// ============================================================================
// SUMMARY: SNAPSHOT TESTING
// ============================================================================
/*
 * WHEN TO USE SNAPSHOTS:
 * ✓ Complex nested objects
 * ✓ API response formats
 * ✓ Generated HTML/JSON output
 * ✓ Structured data that's hard to verify manually
 * ✓ Format validation (currency, dates, etc.)
 *
 * WHEN NOT TO USE SNAPSHOTS:
 * ✗ Simple boolean/number values
 * ✗ Dynamic data (timestamps, IDs, random values)
 * ✗ Performance metrics
 * ✗ Values that change frequently
 * ✗ Instead use explicit assertions
 *
 * SNAPSHOT WORKFLOW:
 * 1. Test runs first time: snapshot created
 * 2. Test runs again: compared to stored snapshot
 * 3. If different: test fails, review changes
 * 4. If intentional: update snapshot with -u flag
 * 5. Commit updated snapshots to git
 *
 * BEST PRACTICES:
 * - Review snapshot diffs carefully
 * - Keep snapshots small and focused
 * - Update snapshots when intentional changes made
 * - Use inline snapshots for small values
 * - Exclude dynamic fields from snapshots
 * - Document why snapshot exists
 */
