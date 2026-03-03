/**
 * Parameterized/Data-Driven Testing Strategy
 * ===========================================
 *
 * Parameterized tests (Data-driven tests = การทดสอบโดยใช้ข้อมูลหลายชุด)
 * run the same test logic with different input data. Instead of writing
 * multiple test cases with repeated logic, you define the test once
 * and run it with different parameters.
 *
 * BENEFITS:
 * - DRY: Don't repeat test logic multiple times
 * - Easy to add more test cases: just add data
 * - Better coverage: test more scenarios without duplicating code
 * - Clear data: test cases are visible as data
 *
 * USE test.each() for parameterized tests in vitest
 * USE describe.each() to create multiple describe blocks
 */

import { describe, it, expect } from 'vitest';
import * as validators from '../../server/utils/validators.js';
import * as helpers from '../../server/utils/helpers.js';

// ============================================================================
// EXAMPLE 1: test.each() for email validation
// ============================================================================

describe('Parameterized: Email Validation (test.each)', () => {
  // Define test cases as array of arrays
  // Each inner array is: [input, expected, description]
  const validEmails = [
    'user@example.com',
    'john.doe@example.co.uk',
    'alice+tag@domain.com',
    'test123@test-domain.org',
    'simple@email.com'
  ];

  const invalidEmails = [
    'notanemail',
    'missing@domain',
    '@nodomain.com',
    'spaces in@email.com',
    'double@@domain.com',
    ''
  ];

  // Run test multiple times with different inputs
  describe('Valid emails', () => {
    it.each(validEmails)('should validate email: %s', (email) => {
      // %s is replaced with the first parameter (email)
      const result = validators.isValidEmail(email);
      expect(result).toBe(true);
    });
  });

  describe('Invalid emails', () => {
    it.each(invalidEmails)('should reject invalid email: %s', (email) => {
      const result = validators.isValidEmail(email);
      expect(result).toBe(false);
    });
  });
});

// ============================================================================
// EXAMPLE 2: test.each() with multiple parameters and descriptions
// ============================================================================

describe('Parameterized: Email Validation (with descriptions)', () => {
  // Format: [email, expected, description]
  const testCases = [
    ['user@example.com', true, 'basic email'],
    ['john.doe@example.co.uk', true, 'email with dot in local part'],
    ['alice+tag@domain.com', true, 'email with plus sign'],
    ['test123@test-domain.org', true, 'email with numbers and dashes'],
    ['notanemail', false, 'missing @ sign'],
    ['@nodomain.com', false, 'missing local part'],
    ['spaces in@email.com', false, 'contains spaces'],
    ['', false, 'empty string']
  ];

  // Use describe() parameter name and description parameter
  it.each(testCases)(
    'should validate "$email" as %s (%s)',
    (email, expected, description) => {
      const result = validators.isValidEmail(email);
      expect(result).toBe(expected);
    }
  );
});

// ============================================================================
// EXAMPLE 3: test.each() for currency formatting
// ============================================================================

describe('Parameterized: Currency Formatting (test.each)', () => {
  // Test different amounts
  const currencyTestCases = [
    [0, '฿0'],
    [100, '฿100'],
    [1000, '฿1,000'],
    [5500, '฿5,500'],
    [45000, '฿45,000'],
    [999999, '฿999,999'],
    [1000000, '฿1,000,000']
  ];

  it.each(currencyTestCases)(
    'should format %i as "%s"',
    (amount, expected) => {
      const result = validators.formatCurrency(amount);
      expect(result).toBe(expected);
    }
  );
});

// ============================================================================
// EXAMPLE 4: test.each() for discount calculation
// ============================================================================

describe('Parameterized: Discount Calculation', () => {
  const discountTestCases = [
    // [subtotal, coupon, expectedDiscount, description]
    [1000, 'SAVE10', 100, 'SAVE10 gives 10% discount'],
    [5000, 'SAVE10', 500, 'SAVE10 on 5000'],
    [1000, 'SAVE20', 200, 'SAVE20 gives 20% discount'],
    [5000, 'SAVE20', 1000, 'SAVE20 on 5000'],
    [1000, 'INVALID', 0, 'invalid coupon gives no discount'],
    [5000, '', 0, 'empty coupon gives no discount'],
    [1000, 'save10', 100, 'coupon is case-insensitive']
  ];

  it.each(discountTestCases)(
    'should calculate %i with "%s" = %i discount (%s)',
    (subtotal, coupon, expectedDiscount, description) => {
      const discount = helpers.calculateDiscount(subtotal, coupon);
      expect(discount).toBe(expectedDiscount);
    }
  );
});

// ============================================================================
// EXAMPLE 5: test.each() for password validation
// ============================================================================

describe('Parameterized: Password Validation', () => {
  const passwordTests = [
    // [password, isValid, description]
    ['password123', true, '6+ characters is valid'],
    ['myPass', true, 'exactly 6 characters is valid'],
    ['short', false, 'less than 6 characters is invalid'],
    ['', false, 'empty string is invalid'],
    ['123456', true, 'numbers only, 6 chars'],
    ['!@#$%^', true, 'special chars, 6+ chars'],
    ['pass word', true, 'with space is still valid if 6+'],
    ['a', false, 'single character'],
    ['12345', false, '5 characters is too short']
  ];

  it.each(passwordTests)(
    'should validate password "%s" as %s (%s)',
    (password, expected, description) => {
      const result = validators.isValidPassword(password);
      expect(result).toBe(expected);
    }
  );
});

// ============================================================================
// EXAMPLE 6: test.each() for product ID validation
// ============================================================================

describe('Parameterized: Product ID Validation', () => {
  const productIdTests = [
    [1, true],
    [100, true],
    [999999, true],
    [0, false],
    [-1, false],
    ['abc', false],
    ['', false],
    ['1', true], // String that can be parsed as positive int
    [3.7, true], // Will be parsed as int 3
    [null, false]
  ];

  it.each(productIdTests)(
    'should validate product ID %p as %s',
    (id, expected) => {
      const result = validators.isValidProductId(id);
      expect(result).toBe(expected);
    }
  );
});

// ============================================================================
// EXAMPLE 7: test.each() for quantity validation
// ============================================================================

describe('Parameterized: Quantity Validation', () => {
  const quantityTests = [
    [1, true],
    [10, true],
    [100, true],
    [1000, true],
    [0, false],
    [-1, false],
    [-10, false],
    ['5', true], // String parseable to positive int
    ['0', false],
    ['abc', false],
    ['', false]
  ];

  it.each(quantityTests)(
    'quantity %p should be %s',
    (quantity, expected) => {
      const result = validators.isValidQuantity(quantity);
      expect(result).toBe(expected);
    }
  );
});

// ============================================================================
// EXAMPLE 8: test.each() for name validation
// ============================================================================

describe('Parameterized: Name Validation', () => {
  const nameTests = [
    ['John Doe', true, '8 characters'],
    ['Al', true, 'exactly 2 characters'],
    ['Alice', true, '5 characters'],
    ['A Name That Is Exactly Fifty Characters Long 12', true, '50 characters'],
    ['A', false, 'only 1 character'],
    ['XX Name That Is More Than Fifty Characters Long 123', false, '51 characters'],
    ['Jo', true, '2 characters (minimum)'],
    ['', false, 'empty string'],
    ['John Doe Jr', true, 'with suffix'],
    ['李明', true, 'Chinese characters'] // Should be 2 chars
  ];

  it.each(nameTests)(
    'name "%s" should be %s (%s)',
    (name, expected, description) => {
      const result = validators.isValidName(name);
      expect(result).toBe(expected);
    }
  );
});

// ============================================================================
// EXAMPLE 9: describe.each() for testing multiple endpoints
// ============================================================================

describe('Parameterized: API Endpoints (describe.each)', () => {
  // Define endpoints to test
  const endpoints = [
    ['/api/products', 'GET', 'Products endpoint'],
    ['/api/cart', 'GET', 'Cart endpoint'],
    ['/api/orders', 'GET', 'Orders endpoint'],
    ['/api/auth/login', 'POST', 'Login endpoint'],
    ['/api/auth/register', 'POST', 'Register endpoint']
  ];

  // describe.each creates a describe block for each test case
  describe.each(endpoints)(
    '%s [%s]',
    (endpoint, method, description) => {
      it('should be accessible', () => {
        expect(endpoint).toBeDefined();
        expect(method).toMatch(/^(GET|POST|PUT|DELETE|PATCH)$/);
      });

      it('should have valid endpoint name', () => {
        expect(endpoint).toMatch(/^\/api\//);
      });

      it(`[${method}] should be a valid HTTP method`, () => {
        const validMethods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];
        expect(validMethods).toContain(method);
      });
    }
  );
});

// ============================================================================
// EXAMPLE 10: Complex test data with objects
// ============================================================================

describe('Parameterized: Complex Data (Objects)', () => {
  const userValidationTests = [
    {
      input: { email: 'valid@example.com', password: 'password123' },
      expectedEmail: true,
      expectedPassword: true,
      description: 'all valid'
    },
    {
      input: { email: 'invalid', password: 'password123' },
      expectedEmail: false,
      expectedPassword: true,
      description: 'invalid email'
    },
    {
      input: { email: 'valid@example.com', password: 'short' },
      expectedEmail: true,
      expectedPassword: false,
      description: 'password too short'
    },
    {
      input: { email: 'invalid', password: 'short' },
      expectedEmail: false,
      expectedPassword: false,
      description: 'both invalid'
    }
  ];

  it.each(userValidationTests)(
    'should validate user data: $description',
    ({ input, expectedEmail, expectedPassword }) => {
      const emailValid = validators.isValidEmail(input.email);
      const passwordValid = validators.isValidPassword(input.password);

      expect(emailValid).toBe(expectedEmail);
      expect(passwordValid).toBe(expectedPassword);
    }
  );
});

// ============================================================================
// EXAMPLE 11: Parameterized test for calculation functions
// ============================================================================

describe('Parameterized: Calculate Total with Various Items', () => {
  const calculationTests = [
    // [items, expectedTotal, description]
    [
      [{ price: 100, quantity: 1 }],
      100,
      'single item'
    ],
    [
      [
        { price: 100, quantity: 2 },
        { price: 50, quantity: 1 }
      ],
      250,
      'multiple items'
    ],
    [
      [
        { price: 1000, quantity: 1 },
        { price: 500, quantity: 2 },
        { price: 100, quantity: 5 }
      ],
      2500,
      'three different items'
    ],
    [
      [],
      0,
      'empty cart'
    ],
    [
      [
        { price: 999999, quantity: 1 }
      ],
      999999,
      'large amount'
    ]
  ];

  it.each(calculationTests)(
    'should calculate total (%s)',
    (items, expectedTotal, description) => {
      const total = validators.calculateTotal(items);
      expect(total).toBe(expectedTotal);
    }
  );
});

// ============================================================================
// EXAMPLE 12: Table-driven test format (alternative syntax)
// ============================================================================

describe('Parameterized: Table-Driven Test Format', () => {
  // Table-driven tests are very readable
  const testTable = [
    //  input        | expected | description
    ['user@ok.com', true, 'simple email'],
    ['a@b.co', true, 'minimal email'],
    ['not-email', false, 'missing @'],
    ['missing-tld@domain', false, 'missing TLD']
  ];

  it.each(testTable)(
    'email validation: "%s" should be %s (%s)',
    (email, expected, description) => {
      expect(validators.isValidEmail(email)).toBe(expected);
    }
  );
});

// ============================================================================
// EXAMPLE 13: Nested parameterized tests
// ============================================================================

describe('Parameterized: Nested Test Cases', () => {
  const userTypes = ['customer', 'admin', 'moderator'];
  const productIds = [1, 2, 3];

  userTypes.forEach(userType => {
    describe(`${userType} user`, () => {
      productIds.forEach(productId => {
        it(`should access product ${productId}`, () => {
          // Test logic
          expect(validators.isValidProductId(productId)).toBe(true);
        });
      });
    });
  });
});

// ============================================================================
// SUMMARY: PARAMETERIZED TESTING
// ============================================================================
/*
 * SYNTAX:
 * it.each(testData)('description with %s placeholders', (params) => {
 *   // test logic
 * });
 *
 * PLACEHOLDER VARIABLES:
 * %s - string
 * %i - integer
 * %j - object (JSON formatted)
 * %d - decimal number
 * $variable - variable from object test case
 *
 * BENEFITS:
 * ✓ Less code duplication
 * ✓ Easy to add more test cases (just add data)
 * ✓ Better test coverage with minimal effort
 * ✓ Test data is visible and organized
 * ✓ Easy to spot patterns in test data
 *
 * WHEN TO USE:
 * ✓ Testing same logic with different inputs
 * ✓ Testing all valid/invalid cases
 * ✓ Boundary value testing
 * ✓ Testing multiple endpoints/functions
 *
 * WHEN NOT TO USE:
 * ✗ Complex setup/teardown per test
 * ✗ Tests that need different assertions
 * ✗ Tests with complex dependencies
 */
