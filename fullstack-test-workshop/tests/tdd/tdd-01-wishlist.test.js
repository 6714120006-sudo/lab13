// ==========================================
// 🎯 TDD Lab 1: Wishlist Feature
// ==========================================
//
// วัตถุประสงค์ (Goal):
// Implement wishlist functions ใน server/data/store.js
// เพื่อให้ user สามารถ save products ที่ชื่นชอบได้
//
// 📋 วิธีทำ (How to do TDD):
// 1. รัน test นี้ก่อน → จะ FAIL ทั้งหมด (all red ❌)
// 2. implement ฟังก์ชันทีละตัวใน server/data/store.js
// 3. รัน test อีกครั้ง → ต้อง PASS ทีละตัว (turn green ✅)
// 4. refactor code ให้ clean
//
// 🎁 ฟังก์ชันที่ต้อง implement:
// - addToWishlist(userId, productId)  → เพิ่ม product ในรายการที่ชอบ
// - getWishlist(userId)               → ดึง wishlist ของ user
// - removeFromWishlist(userId, productId) → ลบ product จาก wishlist
// - isInWishlist(userId, productId)   → ตรวจสอบว่า product อยู่ใน wishlist หรือไม่
// - clearWishlist(userId)             → ลบทั้งหมด wishlist ของ user
//
// 💡 Tips:
// - ใช้ object เก็บ wishlist: let wishlists = {}
// - wishlists[userId] = [productId1, productId2, ...]
// - ใช้ Set ไม่ให้มี duplicate: new Set()
// - import functions ในส่วน import ด้านล่าง
//
// 🏆 Success Criteria:
// - User can add product to wishlist
// - No duplicate products in wishlist
// - User can remove product from wishlist
// - Can check if product is in wishlist
// - New user has empty wishlist
// - Can clear entire wishlist

import { describe, it, expect, beforeEach } from 'vitest'

// TODO: Import these functions from server/data/store.js
// Uncomment this when functions are implemented:
// import {
//   addToWishlist,
//   getWishlist,
//   removeFromWishlist,
//   isInWishlist,
//   clearWishlist
// } from '../../server/data/store.js'

// ⚠️ For now, they don't exist yet - that's the point of TDD!
// You'll implement them in store.js

describe('TDD 1: Wishlist Feature', () => {
  // Reset wishlist before each test (like a fresh database)
  beforeEach(() => {
    // 💡 Tip: If you add a reset function to store.js, use it here
    // resetWishlistForTesting()
  })

  // ============================================
  // TEST 1: Add product to wishlist
  // ============================================
  it('should add a product to user wishlist', () => {
    // 📝 Test Setup:
    const userId = 'user-123'
    const productId = 1

    // 📝 Test Action:
    // addToWishlist(userId, productId)

    // 📝 Test Assertion:
    // expect(isInWishlist(userId, productId)).toBe(true)
    // expect(getWishlist(userId).length).toBe(1)
    // expect(getWishlist(userId)[0]).toBe(productId)

    // 💡 Hint:
    // - Function should create user's wishlist if not exists
    // - Return true or the updated wishlist
  })

  // ============================================
  // TEST 2: No duplicate products
  // ============================================
  it('should not add duplicate products to wishlist', () => {
    // 📝 Setup:
    const userId = 'user-456'
    const productId = 2

    // 📝 Action:
    // addToWishlist(userId, productId)  // Add first time
    // addToWishlist(userId, productId)  // Add same product again

    // 📝 Assertion:
    // expect(getWishlist(userId).length).toBe(1)
    // ✏️ Wishlist should still have only 1 product

    // 💡 Hint:
    // - Check if product already exists before adding
    // - Use Set to prevent duplicates
    // - Or use indexOf() to check
  })

  // ============================================
  // TEST 3: Get wishlist for user
  // ============================================
  it('should get all products in user wishlist', () => {
    // 📝 Setup:
    const userId = 'user-789'
    const productIds = [1, 3, 5]

    // 📝 Action:
    // Add multiple products
    // productIds.forEach(id => addToWishlist(userId, id))

    // 📝 Assertion:
    // const wishlist = getWishlist(userId)
    // expect(wishlist.length).toBe(3)
    // expect(wishlist).toContain(1)
    // expect(wishlist).toContain(3)
    // expect(wishlist).toContain(5)

    // 💡 Hint:
    // - Return array of product IDs
    // - Or array of product objects
    // - Empty array for users with no wishlist
  })

  // ============================================
  // TEST 4: Remove product from wishlist
  // ============================================
  it('should remove product from wishlist', () => {
    // 📝 Setup:
    const userId = 'user-101'
    const productId = 1
    const otherProductId = 2

    // 📝 Action:
    // addToWishlist(userId, productId)
    // addToWishlist(userId, otherProductId)
    // removeFromWishlist(userId, productId)

    // 📝 Assertion:
    // expect(isInWishlist(userId, productId)).toBe(false)
    // expect(isInWishlist(userId, otherProductId)).toBe(true)
    // expect(getWishlist(userId).length).toBe(1)

    // 💡 Hint:
    // - Remove product from array
    // - Use filter() or splice()
    // - Return updated wishlist
  })

  // ============================================
  // TEST 5: Check if product in wishlist
  // ============================================
  it('should check if product is in wishlist', () => {
    // 📝 Setup:
    const userId = 'user-202'
    const productId = 1

    // 📝 Action:
    // addToWishlist(userId, productId)

    // 📝 Assertion:
    // expect(isInWishlist(userId, productId)).toBe(true)
    // expect(isInWishlist(userId, 999)).toBe(false)

    // 💡 Hint:
    // - Return boolean (true/false)
    // - Use includes() or indexOf() to check
  })

  // ============================================
  // TEST 6: Empty wishlist for new user
  // ============================================
  it('should return empty array for user with no wishlist', () => {
    // 📝 Setup:
    const userId = 'new-user-xyz'

    // 📝 Action:
    // const wishlist = getWishlist(userId)

    // 📝 Assertion:
    // expect(Array.isArray(wishlist)).toBe(true)
    // expect(wishlist.length).toBe(0)

    // 💡 Hint:
    // - Create empty wishlist automatically
    // - Don't throw error for unknown user
    // - Initialize on first call
  })

  // ============================================
  // TEST 7: Remove non-existent product
  // ============================================
  it('should handle removing non-existent product gracefully', () => {
    // 📝 Setup:
    const userId = 'user-303'
    const productId = 1

    // 📝 Action:
    // addToWishlist(userId, productId)
    // removeFromWishlist(userId, 999)  // Remove product that's not there

    // 📝 Assertion:
    // expect(getWishlist(userId).length).toBe(1)
    // ✏️ Original product should still be there

    // 💡 Hint:
    // - Don't throw error if product not found
    // - Just return wishlist unchanged
  })

  // ============================================
  // TEST 8: Clear entire wishlist
  // ============================================
  it('should clear all products from wishlist', () => {
    // 📝 Setup:
    const userId = 'user-404'

    // 📝 Action:
    // addToWishlist(userId, 1)
    // addToWishlist(userId, 2)
    // addToWishlist(userId, 3)
    // clearWishlist(userId)

    // 📝 Assertion:
    // expect(getWishlist(userId).length).toBe(0)

    // 💡 Hint:
    // - Delete all items
    // - Return empty array
  })

  // ============================================
  // TEST 9: Multiple users independent wishlists
  // ============================================
  it('should maintain separate wishlists for different users', () => {
    // 📝 Setup:
    const userId1 = 'user-1'
    const userId2 = 'user-2'

    // 📝 Action:
    // addToWishlist(userId1, 1)
    // addToWishlist(userId1, 2)
    // addToWishlist(userId2, 3)
    // addToWishlist(userId2, 4)

    // 📝 Assertion:
    // expect(getWishlist(userId1).length).toBe(2)
    // expect(getWishlist(userId2).length).toBe(2)
    // expect(getWishlist(userId1)).toContain(1)
    // expect(getWishlist(userId1)).not.toContain(3)
    // expect(getWishlist(userId2)).toContain(3)
    // expect(getWishlist(userId2)).not.toContain(1)

    // 💡 Hint:
    // - Use object keyed by userId
    // - wishlists = { 'user-1': [...], 'user-2': [...] }
    // - Each user has independent wishlist
  })

  // ============================================
  // TEST 10: Add invalid product ID
  // ============================================
  it('should validate product ID before adding', () => {
    // 📝 Setup:
    const userId = 'user-505'
    const invalidProductId = -1
    const invalidProductId2 = 0
    const invalidProductId3 = 'not-a-number'

    // 📝 Action & Assertion:
    // Test with negative ID
    // expect(() => addToWishlist(userId, invalidProductId)).toThrow()
    // OR
    // expect(addToWishlist(userId, invalidProductId)).toBe(false)

    // Test with zero
    // expect(addToWishlist(userId, invalidProductId2)).toBe(false)

    // Test with non-number
    // expect(addToWishlist(userId, invalidProductId3)).toBe(false)

    // 💡 Hint:
    // - Validate productId is positive integer
    // - Either throw error or return false/null
    // - Don't add invalid products to wishlist
  })
})

// ============================================
// 📚 Additional Learning Resources
// ============================================
//
// When implementing, consider:
// 1. Data Structure:
//    let wishlists = {}
//    wishlists = {
//      'user-1': [1, 2, 3],
//      'user-2': [5, 6]
//    }
//
// 2. Implementation Patterns:
//    - Check if user exists: wishlists[userId] = wishlists[userId] || []
//    - Add product: wishlists[userId].push(productId)
//    - Check exists: wishlists[userId].includes(productId)
//    - Remove: wishlists[userId] = wishlists[userId].filter(id => id !== productId)
//
// 3. Edge Cases to Handle:
//    - Null/undefined userId
//    - Invalid productId
//    - Duplicate entries
//    - Removing from empty wishlist
//    - Unknown user operations
//
// 4. Best Practices:
//    - Always validate inputs
//    - Return consistent data types
//    - Don't expose internal structure
//    - Make functions pure (no side effects)
//    - Add comments for clarity
