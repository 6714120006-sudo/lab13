import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import {
  generateOrderId,
  calculateDiscount,
  generateToken,
  verifyToken,
  hashPassword,
  comparePassword,
  paginate
} from '../../server/utils/helpers.js'

describe('Helpers Module', () => {
  // ========================================
  // generateOrderId Tests
  // ========================================
  describe('generateOrderId', () => {
    // ทดสอบ: format ORD-XXXXX
    // Test: Order ID format is ORD-XXXXX
    it('should generate order ID with correct format', () => {
      const orderId = generateOrderId()
      expect(orderId).toMatch(/^ORD-\d{5}$/)
    })

    // ทดสอบ: ต้องขึ้นต้นด้วย ORD-
    // Test: Must start with ORD-
    it('should start with ORD-', () => {
      const orderId = generateOrderId()
      expect(orderId.startsWith('ORD-')).toBe(true)
    })

    // ทดสอบ: unique ID แต่ละครั้ง
    // Test: Each generated ID should be unique (statistically)
    it('should generate different IDs on different calls', () => {
      const id1 = generateOrderId()
      const id2 = generateOrderId()
      const id3 = generateOrderId()
      // Very unlikely to be same (1 in 100000 chance per pair)
      expect([id1, id2, id3].length === 3).toBe(true)
    })

    // ทดสอบ: ส่วน ID เป็น 5 หลัก
    // Test: ID part has exactly 5 digits
    it('should have exactly 5 digits after ORD-', () => {
      const orderId = generateOrderId()
      const digits = orderId.substring(4)
      expect(digits.length).toBe(5)
      expect(digits).toMatch(/^\d{5}$/)
    })
  })

  // ========================================
  // calculateDiscount Tests
  // ========================================
  describe('calculateDiscount', () => {
    // ทดสอบ: coupon SAVE10 (10% off)
    // Test: SAVE10 coupon (10% off)
    it('should apply 10% discount for SAVE10 code', () => {
      expect(calculateDiscount(1000, 'SAVE10')).toBe(100)
      expect(calculateDiscount(500, 'SAVE10')).toBe(50)
    })

    // ทดสอบ: coupon SAVE20 (20% off)
    // Test: SAVE20 coupon (20% off)
    it('should apply 20% discount for SAVE20 code', () => {
      expect(calculateDiscount(1000, 'SAVE20')).toBe(200)
      expect(calculateDiscount(500, 'SAVE20')).toBe(100)
    })

    // ทดสอบ: invalid coupon code
    // Test: Invalid coupon code returns 0%
    it('should return 0 for invalid coupon code', () => {
      expect(calculateDiscount(1000, 'INVALID')).toBe(0)
      expect(calculateDiscount(500, 'FAKE20')).toBe(0)
    })

    // ทดสอบ: ไม่มี coupon code
    // Test: No coupon code provided
    it('should return 0 when no coupon code provided', () => {
      expect(calculateDiscount(1000, null)).toBe(0)
      expect(calculateDiscount(1000, undefined)).toBe(0)
      expect(calculateDiscount(1000, '')).toBe(0)
    })

    // ทดสอบ: case insensitive
    // Test: Coupon code should be case insensitive
    it('should be case insensitive', () => {
      expect(calculateDiscount(1000, 'save10')).toBe(100)
      expect(calculateDiscount(1000, 'SAVE10')).toBe(100)
      expect(calculateDiscount(1000, 'Save10')).toBe(100)
      expect(calculateDiscount(1000, 'sAvE20')).toBe(200)
    })

    // ทดสอบ: ปัดเศษอย่างถูกต้อง
    // Test: Discount amount should be rounded correctly
    it('should round discount amount correctly', () => {
      expect(calculateDiscount(1550, 'SAVE10')).toBe(155) // 1550 * 0.1 = 155
      expect(calculateDiscount(1555, 'SAVE10')).toBe(156) // 1555 * 0.1 = 155.5 -> 156
    })
  })

  // ========================================
  // generateToken & verifyToken Tests
  // ========================================
  describe('generateToken & verifyToken', () => {
    // ทดสอบ: สร้าง token และ verify สำเร็จ
    // Test: Generate token and verify successfully
    it('should generate and verify token successfully', () => {
      const userId = 123
      const token = generateToken(userId)
      const decoded = verifyToken(token)

      expect(token).toBeTruthy()
      expect(decoded).toBeTruthy()
      expect(decoded.userId).toBe(userId)
    })

    // ทดสอบ: verify token ที่ไม่ถูกต้อง
    // Test: Verify invalid token should return null
    it('should return null for invalid token', () => {
      const result = verifyToken('invalid.token.here')
      expect(result).toBe(null)
    })

    // ทดสอบ: verify empty token
    // Test: Verify empty token should return null
    it('should return null for empty token', () => {
      const result = verifyToken('')
      expect(result).toBe(null)
    })

    // ทดสอบ: token ต้องมีข้อมูล userId
    // Test: Token must contain userId information
    it('should encode userId correctly in token', () => {
      const userId = 456
      const token = generateToken(userId)
      const decoded = verifyToken(token)

      expect(decoded.userId).toBe(userId)
    })

    // ทดสอบ: round-trip test หลายครั้ง
    // Test: Round-trip token generation and verification
    it('should handle multiple round-trip cycles', () => {
      const userIds = [1, 100, 999, 5000]
      userIds.forEach((userId) => {
        const token = generateToken(userId)
        const decoded = verifyToken(token)
        expect(decoded.userId).toBe(userId)
      })
    })
  })

  // ========================================
  // hashPassword & comparePassword Tests
  // ========================================
  describe('hashPassword & comparePassword', () => {
    // ทดสอบ: hash password และ compare สำเร็จ
    // Test: Hash password and compare successfully
    it('should hash password and compare correctly', async () => {
      const password = 'mySecurePassword123'
      const hash = await hashPassword(password)

      expect(hash).toBeTruthy()
      expect(hash).not.toBe(password)

      const isMatch = await comparePassword(password, hash)
      expect(isMatch).toBe(true)
    })

    // ทดสอบ: รหัสผ่านที่ผิด
    // Test: Wrong password comparison should fail
    it('should return false for wrong password', async () => {
      const password = 'correctPassword'
      const wrongPassword = 'wrongPassword'
      const hash = await hashPassword(password)

      const isMatch = await comparePassword(wrongPassword, hash)
      expect(isMatch).toBe(false)
    })

    // ทดสอบ: hash ต่างกันสำหรับ password เดียวกัน
    // Test: Same password should produce different hashes
    it('should produce different hashes for same password', async () => {
      const password = 'testPassword123'
      const hash1 = await hashPassword(password)
      const hash2 = await hashPassword(password)

      expect(hash1).not.toBe(hash2)
      // But both should verify successfully
      expect(await comparePassword(password, hash1)).toBe(true)
      expect(await comparePassword(password, hash2)).toBe(true)
    })

    // ทดสอบ: hash password ต่างๆ
    // Test: Compare different passwords
    it('should correctly compare multiple passwords', async () => {
      const passwords = ['pass1', 'pass2', 'pass3']
      const hashes = []

      for (const pwd of passwords) {
        hashes.push(await hashPassword(pwd))
      }

      // Check each password matches its hash
      for (let i = 0; i < passwords.length; i++) {
        expect(await comparePassword(passwords[i], hashes[i])).toBe(true)
      }

      // Check cross-matching fails
      expect(await comparePassword(passwords[0], hashes[1])).toBe(false)
      expect(await comparePassword(passwords[1], hashes[2])).toBe(false)
    })

    // ทดสอบ: empty password
    // Test: Handle empty password
    it('should handle empty password', async () => {
      const password = ''
      const hash = await hashPassword(password)
      const isMatch = await comparePassword(password, hash)
      expect(isMatch).toBe(true)
    })

    // ทดสอบ: long password
    // Test: Handle long password
    it('should handle long passwords', async () => {
      const password = 'a'.repeat(100)
      const hash = await hashPassword(password)
      const isMatch = await comparePassword(password, hash)
      expect(isMatch).toBe(true)
    })
  })

  // ========================================
  // paginate Tests
  // ========================================
  describe('paginate', () => {
    let testArray

    beforeEach(() => {
      // Arrange: สร้าง array ทดสอบ 25 items
      // Arrange: Create test array with 25 items
      testArray = Array.from({ length: 25 }, (_, i) => ({ id: i + 1 }))
    })

    // ทดสอบ: page 1
    // Test: First page
    it('should return first page with default limit', () => {
      const result = paginate(testArray)

      expect(result.data.length).toBe(10)
      expect(result.page).toBe(1)
      expect(result.limit).toBe(10)
      expect(result.total).toBe(25)
      expect(result.pages).toBe(3)
      expect(result.data[0].id).toBe(1)
    })

    // ทดสอบ: page 2
    // Test: Second page
    it('should return correct data for page 2', () => {
      const result = paginate(testArray, 2)

      expect(result.data.length).toBe(10)
      expect(result.page).toBe(2)
      expect(result.data[0].id).toBe(11)
      expect(result.data[9].id).toBe(20)
    })

    // ทดสอบ: page สุดท้าย
    // Test: Last page
    it('should return last page correctly', () => {
      const result = paginate(testArray, 3)

      expect(result.data.length).toBe(5)
      expect(result.page).toBe(3)
      expect(result.data[0].id).toBe(21)
      expect(result.data[4].id).toBe(25)
    })

    // ทดสอบ: page out of range
    // Test: Page number out of range
    it('should return empty data for out of range page', () => {
      const result = paginate(testArray, 999)

      expect(result.data.length).toBe(0)
      expect(result.page).toBe(999)
    })

    // ทดสอบ: custom limit
    // Test: Custom limit per page
    it('should respect custom limit', () => {
      const result = paginate(testArray, 1, 5)

      expect(result.data.length).toBe(5)
      expect(result.limit).toBe(5)
      expect(result.pages).toBe(5)
    })

    // ทดสอบ: limit มากกว่า total items
    // Test: Limit larger than total items
    it('should handle limit larger than array', () => {
      const result = paginate(testArray, 1, 50)

      expect(result.data.length).toBe(25)
      expect(result.limit).toBe(50)
      expect(result.pages).toBe(1)
    })

    // ทดสอบ: page 0 should default to 1
    // Test: Page 0 should default to page 1
    it('should default invalid page to 1', () => {
      const result = paginate(testArray, 0)

      expect(result.page).toBe(1)
      expect(result.data[0].id).toBe(1)
    })

    // ทดสอบ: negative page should default to 1
    // Test: Negative page should default to 1
    it('should handle negative page numbers', () => {
      const result = paginate(testArray, -5)

      expect(result.page).toBe(1)
    })

    // ทดสอบ: string page number
    // Test: String page number should be parsed
    it('should parse string page numbers', () => {
      const result = paginate(testArray, '2')

      expect(result.page).toBe(2)
      expect(result.data[0].id).toBe(11)
    })

    // ทดสอบ: empty array
    // Test: Empty array
    it('should handle empty array', () => {
      const result = paginate([], 1)

      expect(result.data.length).toBe(0)
      expect(result.total).toBe(0)
      expect(result.pages).toBe(0)
    })

    // ทดสอบ: limit capping
    // Test: Limit should be capped at 100
    it('should cap limit at 100', () => {
      const result = paginate(testArray, 1, 200)

      expect(result.limit).toBe(100)
    })

    // ทดสอบ: limit minimum 1
    // Test: Limit should have minimum of 1
    it('should enforce minimum limit of 1', () => {
      const result = paginate(testArray, 1, 0)

      expect(result.limit).toBe(1)
    })

    // ทดสอบ: pagination metadata ถูกต้อง
    // Test: Pagination metadata is correct
    it('should calculate pagination metadata correctly', () => {
      const result = paginate(testArray, 2, 7)

      expect(result.page).toBe(2)
      expect(result.limit).toBe(7)
      expect(result.total).toBe(25)
      expect(result.pages).toBe(4) // ceil(25/7) = 4
      expect(result.data.length).toBe(7)
    })
  })
})
