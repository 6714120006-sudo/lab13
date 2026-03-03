import { describe, it, expect } from 'vitest'
import {
  isValidEmail,
  isValidPassword,
  isValidName,
  isValidQuantity,
  isValidProductId,
  calculateTotal,
  formatCurrency,
  sanitizeInput
} from '../../server/utils/validators.js'

describe('Validators Module', () => {
  // ========================================
  // isValidEmail Tests
  // ========================================
  describe('isValidEmail', () => {
    // ทดสอบ: อีเมลที่ถูกต้อง
    // Test: Valid email addresses
    it('should return true for valid emails', () => {
      expect(isValidEmail('user@example.com')).toBe(true)
      expect(isValidEmail('john.doe@company.co.uk')).toBe(true)
      expect(isValidEmail('test123@domain.org')).toBe(true)
    })

    // ทดสอบ: อีเมลที่ไม่มี @
    // Test: Email without @ symbol
    it('should return false for email without @ symbol', () => {
      expect(isValidEmail('userexample.com')).toBe(false)
    })

    // ทดสอบ: อีเมลที่ไม่มี domain
    // Test: Email without domain
    it('should return false for email without domain', () => {
      expect(isValidEmail('user@')).toBe(false)
    })

    // ทดสอบ: อีเมลที่ไม่มี dot
    // Test: Email without dot in domain
    it('should return false for email without dot in domain', () => {
      expect(isValidEmail('user@example')).toBe(false)
    })

    // ทดสอบ: string ว่าง
    // Test: Empty string
    it('should return false for empty string', () => {
      expect(isValidEmail('')).toBe(false)
    })

    // ทดสอบ: null value
    // Test: Null value
    it('should return false for null', () => {
      expect(isValidEmail(null)).toBe(false)
    })

    // ทดสอบ: undefined value
    // Test: Undefined value
    it('should return false for undefined', () => {
      expect(isValidEmail(undefined)).toBe(false)
    })
  })

  // ========================================
  // isValidPassword Tests
  // ========================================
  describe('isValidPassword', () => {
    // ทดสอบ: รหัสผ่าน >= 6 ตัวอักษร
    // Test: Password with at least 6 characters
    it('should return true for password with 6 or more characters', () => {
      expect(isValidPassword('password')).toBe(true)
      expect(isValidPassword('123456')).toBe(true)
      expect(isValidPassword('mySecurePass123')).toBe(true)
    })

    // ทดสอบ: รหัสผ่านที่สั้นกว่า 6 ตัวอักษร
    // Test: Password shorter than 6 characters
    it('should return false for password shorter than 6 characters', () => {
      expect(isValidPassword('12345')).toBe(false)
      expect(isValidPassword('abc')).toBe(false)
      expect(isValidPassword('a')).toBe(false)
    })

    // ทดสอบ: string ว่าง
    // Test: Empty string
    it('should return false for empty string', () => {
      expect(isValidPassword('')).toBe(false)
    })

    // ทดสอบ: non-string value
    // Test: Non-string value (number)
    it('should return false for non-string values', () => {
      expect(isValidPassword(123456)).toBe(false)
      expect(isValidPassword(null)).toBe(false)
      expect(isValidPassword(undefined)).toBe(false)
    })
  })

  // ========================================
  // isValidName Tests
  // ========================================
  describe('isValidName', () => {
    // ทดสอบ: ชื่อที่มี 2-50 ตัวอักษร
    // Test: Name with 2-50 characters
    it('should return true for name with 2-50 characters', () => {
      expect(isValidName('Jo')).toBe(true)
      expect(isValidName('John Doe')).toBe(true)
      expect(isValidName('A'.repeat(50))).toBe(true)
    })

    // ทดสอบ: ชื่อที่มีน้อยกว่า 2 ตัวอักษร
    // Test: Name with less than 2 characters
    it('should return false for name shorter than 2 characters', () => {
      expect(isValidName('A')).toBe(false)
      expect(isValidName('')).toBe(false)
    })

    // ทดสอบ: ชื่อที่มีมากกว่า 50 ตัวอักษร
    // Test: Name with more than 50 characters
    it('should return false for name longer than 50 characters', () => {
      expect(isValidName('A'.repeat(51))).toBe(false)
    })

    // ทดสอบ: null value
    // Test: Null value
    it('should return false for null', () => {
      expect(isValidName(null)).toBe(false)
    })

    // ทดสอบ: non-string value
    // Test: Non-string value (number)
    it('should return false for non-string values', () => {
      expect(isValidName(123)).toBe(false)
      expect(isValidName(undefined)).toBe(false)
    })
  })

  // ========================================
  // isValidQuantity Tests
  // ========================================
  describe('isValidQuantity', () => {
    // ทดสอบ: จำนวนเต็มบวก
    // Test: Positive integer
    it('should return true for positive integers', () => {
      expect(isValidQuantity(1)).toBe(true)
      expect(isValidQuantity(100)).toBe(true)
      expect(isValidQuantity('5')).toBe(true)
    })

    // ทดสอบ: ศูนย์
    // Test: Zero
    it('should return false for zero', () => {
      expect(isValidQuantity(0)).toBe(false)
      expect(isValidQuantity('0')).toBe(false)
    })

    // ทดสอบ: จำนวนลบ
    // Test: Negative number
    it('should return false for negative numbers', () => {
      expect(isValidQuantity(-1)).toBe(false)
      expect(isValidQuantity('-5')).toBe(false)
    })

    // ทดสอบ: ทศนิยม
    // Test: Float/decimal number
    it('should return false for decimal numbers', () => {
      expect(isValidQuantity(1.5)).toBe(false)
      expect(isValidQuantity('2.5')).toBe(false)
    })

    // ทดสอบ: string ที่ไม่ใช่ตัวเลข
    // Test: Non-numeric string
    it('should return false for non-numeric strings', () => {
      expect(isValidQuantity('abc')).toBe(false)
      expect(isValidQuantity('5x')).toBe(false)
    })

    // ทดสอบ: NaN
    // Test: NaN value
    it('should return false for NaN', () => {
      expect(isValidQuantity(NaN)).toBe(false)
    })
  })

  // ========================================
  // isValidProductId Tests
  // ========================================
  describe('isValidProductId', () => {
    // ทดสอบ: ID ที่เป็นจำนวนเต็มบวก
    // Test: Positive integer ID
    it('should return true for positive integer IDs', () => {
      expect(isValidProductId(1)).toBe(true)
      expect(isValidProductId(999)).toBe(true)
      expect(isValidProductId('42')).toBe(true)
    })

    // ทดสอบ: ID ที่เป็น 0
    // Test: Zero ID
    it('should return false for zero', () => {
      expect(isValidProductId(0)).toBe(false)
    })

    // ทดสอบ: ID ที่เป็นลบ
    // Test: Negative ID
    it('should return false for negative numbers', () => {
      expect(isValidProductId(-1)).toBe(false)
    })

    // ทดสอบ: string ที่ไม่ใช่ตัวเลข
    // Test: Non-numeric string
    it('should return false for non-numeric strings', () => {
      expect(isValidProductId('abc')).toBe(false)
    })
  })

  // ========================================
  // calculateTotal Tests
  // ========================================
  describe('calculateTotal', () => {
    // ทดสอบ: คำนวณรวมสินค้าปกติ
    // Test: Calculate total for normal items
    it('should calculate total correctly for normal items', () => {
      const items = [
        { price: 100, quantity: 2 },
        { price: 50, quantity: 1 }
      ]
      expect(calculateTotal(items)).toBe(250)
    })

    // ทดสอบ: array ว่าง
    // Test: Empty array
    it('should return 0 for empty array', () => {
      expect(calculateTotal([])).toBe(0)
    })

    // ทดสอบ: item เดียว
    // Test: Single item
    it('should calculate correctly for single item', () => {
      const items = [{ price: 100, quantity: 3 }]
      expect(calculateTotal(items)).toBe(300)
    })

    // ทดสอบ: item หลายชิ้น
    // Test: Multiple items
    it('should calculate correctly for multiple items', () => {
      const items = [
        { price: 1000, quantity: 1 },
        { price: 500, quantity: 2 },
        { price: 100, quantity: 5 }
      ]
      expect(calculateTotal(items)).toBe(2500)
    })
  })

  // ========================================
  // formatCurrency Tests
  // ========================================
  describe('formatCurrency', () => {
    // ทดสอบ: จำนวนปกติ
    // Test: Normal amount formatting
    it('should format currency with Thai locale', () => {
      expect(formatCurrency(1000)).toBe('฿1,000')
      expect(formatCurrency(100000)).toBe('฿100,000')
    })

    // ทดสอบ: ศูนย์
    // Test: Zero amount
    it('should format zero correctly', () => {
      expect(formatCurrency(0)).toBe('฿0')
    })

    // ทดสอบ: จำนวนลบ
    // Test: Negative amount
    it('should format negative amounts', () => {
      expect(formatCurrency(-1000)).toBe('฿-1,000')
    })

    // ทดสอบ: ทศนิยม (ควรปัดเศษ)
    // Test: Decimal amount (should round)
    it('should round decimal amounts', () => {
      expect(formatCurrency(1000.5)).toBe('฿1,001')
      expect(formatCurrency(1000.4)).toBe('฿1,000')
    })

    // ทดสอบ: string input
    // Test: String input (should convert)
    it('should handle string input', () => {
      expect(formatCurrency('1000')).toContain('฿')
    })
  })

  // ========================================
  // sanitizeInput Tests
  // ========================================
  describe('sanitizeInput', () => {
    // ทดสอบ: string ปกติ
    // Test: Normal string
    it('should return normal string unchanged', () => {
      expect(sanitizeInput('hello world')).toBe('hello world')
    })

    // ทดสอบ: escape HTML tags
    // Test: HTML tags should be escaped
    it('should escape HTML tags', () => {
      expect(sanitizeInput('<script>')).toBe('&lt;script&gt;')
      expect(sanitizeInput('<img src=x>')).toBe('&lt;img src=x&gt;')
    })

    // ทดสอบ: escape special characters
    // Test: Special HTML characters should be escaped
    it('should escape special HTML characters', () => {
      expect(sanitizeInput('&')).toBe('&amp;')
      expect(sanitizeInput('"')).toBe('&quot;')
      expect(sanitizeInput("'")).toBe('&#x27;')
    })

    // ทดสอบ: trim spaces
    // Test: Trim leading and trailing spaces
    it('should trim spaces', () => {
      expect(sanitizeInput('  hello  ')).toBe('hello')
      expect(sanitizeInput('\t\ntest\n\t')).toBe('test')
    })

    // ทดสอบ: combined HTML injection
    // Test: Combined HTML injection attack
    it('should prevent HTML injection attacks', () => {
      expect(sanitizeInput('  <img src=x onerror=alert(1)>  ')).toBe('&lt;img src=x onerror=alert(1)&gt;')
    })

    // ทดสอบ: non-string input
    // Test: Non-string input should return as-is
    it('should return non-string input unchanged', () => {
      expect(sanitizeInput(123)).toBe(123)
      expect(sanitizeInput(null)).toBe(null)
      expect(sanitizeInput(undefined)).toBe(undefined)
    })
  })
})
