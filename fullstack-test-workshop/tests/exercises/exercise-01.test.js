// ==========================================
// แบบฝึกหัด Lab 1: เขียน Unit Test เพิ่มเติม
// Exercise Lab 1: Write more Unit Tests
// ==========================================
//
// คำสั่ง: เขียน test ในส่วนที่ว่างไว้ (TODO)
// Instructions: Write tests in the TODO sections
//
// 💡 เคล็ดลับ:
// - ใช้ expect() เพื่อตรวจสอบค่าที่คาดหวัง
// - เช่น: expect(isValidEmail('test@example.com')).toBe(true)
// - expect(calculateTotal([...]) ).toBe(400)
//
// 🎯 เป้าหมาย:
// - เข้าใจวิธีการ write test
// - test edge cases (กรณีพิเศษ)
// - test error cases (กรณีที่ผิดพลาด)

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

// ============================================
// PART 1: Email Validation Tests
// ============================================
describe('Exercise 1: isValidEmail - เคสเพิ่มเติม', () => {
  // ✅ ตัวอย่าง (Example - already done)
  it('should return true for standard email', () => {
    expect(isValidEmail('user@example.com')).toBe(true)
  })

  // TODO 1: ทดสอบอีเมลที่มี subdomain (test@mail.example.com)
  it('should return true for email with subdomain', () => {
    // เขียน test ที่นี่ (Write your test here)
    // ✏️ Hint: test email format "test@mail.example.com"
  })

  // TODO 2: ทดสอบอีเมลที่มี + (user+tag@example.com)
  it('should return true for email with plus sign', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: เมล Gmail support ดังนี้
  })

  // TODO 3: ทดสอบอีเมลที่เป็น null/undefined
  it('should return false for null or undefined', () => {
    // เขียน test ที่นี่ (test both null and undefined)
    // ✏️ Hint: ลองใส่ null หรือ undefined
  })

  // TODO 4: ทดสอบอีเมลที่มี space
  it('should return false for email with space', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: "user @example.com" or "user@ example.com"
  })

  // TODO 5: ทดสอบอีเมลที่ไม่มี @
  it('should return false for email without @ symbol', () => {
    // เขียน test ที่นี่
  })

  // TODO 6: ทดสอบอีเมลว่าง
  it('should return false for empty string', () => {
    // เขียน test ที่นี่
  })
})

// ============================================
// PART 2: Password Validation Tests
// ============================================
describe('Exercise 2: isValidPassword - เคสเพิ่มเติม', () => {
  // ✅ ตัวอย่าง
  it('should return true for password with 6 characters', () => {
    expect(isValidPassword('123456')).toBe(true)
  })

  // TODO 7: ทดสอบ password ที่มี 7 ตัวอักษร
  it('should return true for password with 7 characters', () => {
    // เขียน test ที่นี่
  })

  // TODO 8: ทดสอบ password ที่มี 5 ตัวอักษร (ควร fail)
  it('should return false for password with 5 characters', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: password ต้องอย่างน้อย 6 ตัว
  })

  // TODO 9: ทดสอบ password ที่เป็น empty string
  it('should return false for empty string', () => {
    // เขียน test ที่นี่
  })

  // TODO 10: ทดสอบ password ที่เป็น null
  it('should return false for null', () => {
    // เขียน test ที่นี่
  })

  // TODO 11: ทดสอบ password ที่เป็น number (ไม่ใช่ string)
  it('should return false for number input', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: password ต้องเป็น string
  })
})

// ============================================
// PART 3: Name Validation Tests
// ============================================
describe('Exercise 3: isValidName - เคสเพิ่มเติม', () => {
  // ✅ ตัวอย่าง
  it('should return true for valid name (2-50 characters)', () => {
    expect(isValidName('John Doe')).toBe(true)
  })

  // TODO 12: ทดสอบชื่อที่มี 1 ตัวอักษร (ควร fail)
  it('should return false for 1 character name', () => {
    // เขียน test ที่นี่
  })

  // TODO 13: ทดสอบชื่อที่มี 51 ตัวอักษร (ควร fail)
  it('should return false for name longer than 50 characters', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: สร้าง string ที่มี 51 ตัวอักษร เช่น 'a'.repeat(51)
  })

  // TODO 14: ทดสอบชื่อที่มี 2 ตัวอักษร (ควร pass)
  it('should return true for exactly 2 character name', () => {
    // เขียน test ที่นี่
  })

  // TODO 15: ทดสอบชื่อที่มี 50 ตัวอักษร (ควร pass)
  it('should return true for exactly 50 character name', () => {
    // เขียน test ที่นี่
  })
})

// ============================================
// PART 4: Calculate Total Tests
// ============================================
describe('Exercise 4: calculateTotal - เคสเพิ่มเติม', () => {
  // ✅ ตัวอย่าง
  it('should calculate total for 2 items', () => {
    const items = [
      { price: 100, quantity: 2 },
      { price: 200, quantity: 1 }
    ]
    expect(calculateTotal(items)).toBe(400)
  })

  // TODO 16: ทดสอบกับ items ที่มีราคาทศนิยม (99.50)
  it('should handle decimal prices', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: { price: 99.50, quantity: 2 } ควรได้ 199
  })

  // TODO 17: ทดสอบกับ items จำนวนมาก (10 items)
  it('should handle many items', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: สร้าง array ด้วย Array(10).fill().map()
  })

  // TODO 18: ทดสอบกับ quantity = 0
  it('should handle zero quantity', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: ถ้า quantity เป็น 0 total ควรจะ 0
  })

  // TODO 19: ทดสอบกับ empty array
  it('should return 0 for empty items array', () => {
    // เขียน test ที่นี่
  })

  // TODO 20: ทดสอบกับ single item
  it('should calculate total for single item', () => {
    // เขียน test ที่นี่
  })
})

// ============================================
// PART 5: Format Currency Tests
// ============================================
describe('Exercise 5: formatCurrency - เคสเพิ่มเติม', () => {
  // ✅ ตัวอย่าง
  it('should format currency with baht symbol', () => {
    expect(formatCurrency(1000)).toBe('฿1,000')
  })

  // TODO 21: ทดสอบ format ของจำนวนเล็กๆ
  it('should format small amounts', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: 100 ควรให้ ฿100
  })

  // TODO 22: ทดสอบ format ของจำนวนใหญ่ๆ
  it('should format large amounts with comma separator', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: 1000000 ควรให้ ฿1,000,000
  })

  // TODO 23: ทดสอบ format ของ decimal (ควร round)
  it('should round decimal amounts', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: 99.5 ควรจะ round ขึ้นหรือลง
  })

  // TODO 24: ทดสอบ format ของ 0
  it('should format zero amount', () => {
    // เขียน test ที่นี่
  })
})

// ============================================
// PART 6: Quantity Validation Tests
// ============================================
describe('Exercise 6: isValidQuantity - เคสเพิ่มเติม', () => {
  // ✅ ตัวอย่าง
  it('should return true for positive integer', () => {
    expect(isValidQuantity(5)).toBe(true)
  })

  // TODO 25: ทดสอบ quantity = 0 (ควร fail)
  it('should return false for zero', () => {
    // เขียน test ที่นี่
  })

  // TODO 26: ทดสอบ quantity negative (ควร fail)
  it('should return false for negative number', () => {
    // เขียน test ที่นี่
  })

  // TODO 27: ทดสอบ quantity เป็น string number (เช่น "5")
  it('should handle string numbers', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: "5" ควรจะ parse เป็น 5 และ return true
  })

  // TODO 28: ทดสอบ quantity เป็น non-numeric string
  it('should return false for non-numeric string', () => {
    // เขียน test ที่นี่
  })
})

// ============================================
// PART 7: Product ID Validation Tests
// ============================================
describe('Exercise 7: isValidProductId - เคสเพิ่มเติม', () => {
  // ✅ ตัวอย่าง
  it('should return true for positive product id', () => {
    expect(isValidProductId(1)).toBe(true)
  })

  // TODO 29: ทดสอบ product id = 0 (ควร fail)
  it('should return false for zero id', () => {
    // เขียน test ที่นี่
  })

  // TODO 30: ทดสอบ product id เป็น string (เช่น "123")
  it('should handle string ids', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: "123" ควรจะ parse และ return true
  })
})

// ============================================
// PART 8: Sanitize Input Tests
// ============================================
describe('Exercise 8: sanitizeInput - เคสเพิ่มเติม', () => {
  // ✅ ตัวอย่าง
  it('should escape HTML special characters', () => {
    expect(sanitizeInput('<script>alert("xss")</script>'))
      .toBe('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;')
  })

  // TODO 31: ทดสอบ trim whitespace
  it('should trim leading and trailing whitespace', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: "  hello  " ควรให้ "hello"
  })

  // TODO 32: ทดสอบ escape & character
  it('should escape ampersand', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: "A & B" ควรให้ "A &amp; B"
  })

  // TODO 33: ทดสอบ escape single quote
  it('should escape single quotes', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: "It's" ควรให้ "It&#x27;s"
  })

  // TODO 34: ทดสอบ input ที่เป็น non-string
  it('should return non-string inputs unchanged', () => {
    // เขียน test ที่นี่
    // ✏️ Hint: sanitizeInput(123) ควรให้ 123
  })
})
