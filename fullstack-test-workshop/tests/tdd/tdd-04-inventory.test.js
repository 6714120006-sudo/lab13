// ==========================================
// 🎯 TDD Lab 4: Inventory Management System
// ==========================================
//
// วัตถุประสงค์ (Goal):
// Implement inventory tracking functions ใน server/data/store.js
// เพื่อควบคุม stock level และ product availability
//
// 📋 วิธีทำ (How to do TDD):
// 1. รัน test → FAIL ทั้งหมด
// 2. implement inventory functions
// 3. รัน test → PASS ทีละตัว
// 4. refactor code
//
// 🎁 ฟังก์ชันที่ต้อง implement:
// - checkStock(productId, quantity)      → Check if stock available
// - reserveStock(productId, quantity)    → Reserve/hold stock (don't sell immediately)
// - releaseStock(productId, quantity)    → Release reserved stock (return to available)
// - decreaseStock(productId, quantity)   → Actually sell/consume stock
// - increaseStock(productId, quantity)   → Add new stock
// - getStockInfo(productId)              → Get full stock info
//
// 📋 Business Rules:
// - Each product has: available, reserved, total stock
// - available = total - reserved - sold
// - Can't reserve more than available
// - Can't sell more than available
// - Inventory must never be negative
// - Track stock movements (optional)
// - Different products tracked separately
//
// 💡 Data Structure:
// let inventory = {
//   1: { available: 10, reserved: 2, sold: 3, total: 15 },
//   2: { available: 50, reserved: 0, sold: 10, total: 60 },
//   ...
// }

import { describe, it, expect, beforeEach } from 'vitest'

// TODO: Import from server/data/store.js
// import {
//   checkStock,
//   reserveStock,
//   releaseStock,
//   decreaseStock,
//   increaseStock,
//   getStockInfo
// } from '../../server/data/store.js'

describe('TDD 4: Inventory Management System', () => {
  beforeEach(() => {
    // Initialize test data
    // Product 1: 10 available, 2 reserved
    // Product 2: 50 available, 0 reserved
    // Can add a resetInventoryForTesting() function
  })

  // ============================================
  // TEST 1: Check stock availability
  // ============================================
  it('should return true when stock is available', () => {
    // 📝 Setup:
    // Product 1 has 10 available
    const productId = 1
    const quantity = 5

    // 📝 Action:
    // const hasStock = checkStock(productId, quantity)

    // 📝 Assertion:
    // expect(hasStock).toBe(true)

    // 💡 Hint:
    // - Check if available >= requested quantity
    // - Return boolean
  })

  it('should return false when stock is insufficient', () => {
    // 📝 Setup:
    // Product 1 has 10 available
    const productId = 1
    const quantity = 15  // Request more than available

    // 📝 Action:
    // const hasStock = checkStock(productId, quantity)

    // 📝 Assertion:
    // expect(hasStock).toBe(false)
  })

  it('should return true when requesting exact available amount', () => {
    // 📝 Setup:
    const productId = 1
    const quantity = 10  // Exact amount available

    // 📝 Action:
    // const hasStock = checkStock(productId, quantity)

    // 📝 Assertion:
    // expect(hasStock).toBe(true)
  })

  it('should return true for zero quantity request', () => {
    // 📝 Setup:
    const productId = 1
    const quantity = 0

    // 📝 Action:
    // const hasStock = checkStock(productId, quantity)

    // 📝 Assertion:
    // expect(hasStock).toBe(true)  // 0 is always available
  })

  // ============================================
  // TEST 2: Reserve stock (hold for order)
  // ============================================
  it('should reserve stock when available', () => {
    // 📝 Setup:
    // Product 1: 10 available, 0 reserved
    const productId = 1
    const quantity = 3

    // 📝 Action:
    // const reserved = reserveStock(productId, quantity)

    // 📝 Assertion:
    // expect(reserved).toBe(true)
    // // After reserve:
    // // available = 10 - 3 = 7
    // // reserved = 0 + 3 = 3
    // const info = getStockInfo(productId)
    // expect(info.available).toBe(7)
    // expect(info.reserved).toBe(3)

    // 💡 Hint:
    // - Decrease available count
    // - Increase reserved count
    // - Check availability before reserving
    // - Return true/false or throw error
  })

  it('should reject reserve when insufficient stock', () => {
    // 📝 Setup:
    const productId = 1
    const quantity = 15  // Request more than 10 available

    // 📝 Action:
    // const reserved = reserveStock(productId, quantity)

    // 📝 Assertion:
    // expect(reserved).toBe(false)
    // OR
    // expect(() => reserveStock(productId, quantity)).toThrow()

    // ✏️ Stock should not change
    // const info = getStockInfo(productId)
    // expect(info.available).toBe(10)
    // expect(info.reserved).toBe(0)
  })

  it('should reserve only available quantity (partial reserve)', () => {
    // 📝 Setup:
    // Product 1: 10 available
    const productId = 1

    // 📝 Action:
    // reserveStock(productId, 7)  // Reserve 7
    // const reserved2 = reserveStock(productId, 5)  // Try reserve 5 more

    // 📝 Assertion:
    // Option A: Fail (can't reserve if insufficient)
    // expect(reserved2).toBe(false)
    //
    // Option B: Partial success (reserve only 3)
    // expect(reserved2).toBe(true)
    // const info = getStockInfo(productId)
    // expect(info.reserved).toBe(10)  // All reserved
  })

  // ============================================
  // TEST 3: Release reserved stock
  // ============================================
  it('should release reserved stock back to available', () => {
    // 📝 Setup:
    // Product 1: 10 available, 2 reserved
    const productId = 1
    const quantity = 2

    // 📝 Action:
    // releaseStock(productId, quantity)

    // 📝 Assertion:
    // After release:
    // available = 10 + 2 = 12
    // reserved = 2 - 2 = 0
    // const info = getStockInfo(productId)
    // expect(info.available).toBe(12)
    // expect(info.reserved).toBe(0)

    // 💡 Hint:
    // - Increase available count
    // - Decrease reserved count
    // - Check reserved >= quantity to release
  })

  it('should handle releasing more than reserved', () => {
    // 📝 Setup:
    // Product 1: 10 available, 2 reserved
    const productId = 1
    const quantity = 5  // Try release 5, but only 2 reserved

    // 📝 Action & Assertion:
    // Option A: Throw error
    // expect(() => releaseStock(productId, quantity)).toThrow()
    //
    // Option B: Release only what's reserved
    // releaseStock(productId, quantity)
    // const info = getStockInfo(productId)
    // expect(info.reserved).toBe(0)  // Release all 2
  })

  it('should handle partial release', () => {
    // 📝 Setup:
    // Product 1: 10 available, 5 reserved
    const productId = 1
    const quantity = 3  // Release only 3 of 5

    // 📝 Action:
    // releaseStock(productId, quantity)

    // 📝 Assertion:
    // const info = getStockInfo(productId)
    // expect(info.available).toBe(13)  // 10 + 3
    // expect(info.reserved).toBe(2)    // 5 - 3
  })

  // ============================================
  // TEST 4: Decrease stock (finalize sale)
  // ============================================
  it('should decrease available stock on sale', () => {
    // 📝 Setup:
    // Product 1: 10 available
    const productId = 1
    const quantity = 3

    // 📝 Action:
    // decreaseStock(productId, quantity)

    // 📝 Assertion:
    // const info = getStockInfo(productId)
    // expect(info.available).toBe(7)   // 10 - 3
    // expect(info.sold).toBe(3)        // Track sold count

    // 💡 Hint:
    // - Decrease available
    // - Increase sold count
    // - Use for finalized orders
  })

  it('should reject decrease when insufficient stock', () => {
    // 📝 Setup:
    const productId = 1
    const quantity = 15

    // 📝 Action & Assertion:
    // expect(() => decreaseStock(productId, quantity)).toThrow()
    // OR
    // expect(decreaseStock(productId, quantity)).toBe(false)
  })

  // ============================================
  // TEST 5: Increase stock (restocking)
  // ============================================
  it('should increase stock on restock', () => {
    // 📝 Setup:
    // Product 1: 10 available
    const productId = 1
    const quantity = 5

    // 📝 Action:
    // increaseStock(productId, quantity)

    // 📝 Assertion:
    // const info = getStockInfo(productId)
    // expect(info.available).toBe(15)  // 10 + 5
    // expect(info.total).toBe(20)      // total increased too

    // 💡 Hint:
    // - Increase available
    // - Increase total
    // - Used when new inventory arrives
  })

  it('should handle large restock', () => {
    // 📝 Setup:
    const productId = 1
    const quantity = 1000

    // 📝 Action:
    // increaseStock(productId, quantity)

    // 📝 Assertion:
    // const info = getStockInfo(productId)
    // expect(info.total).toBe(1010)   // 10 + 1000
  })

  // ============================================
  // TEST 6: Stock workflow (reserve → release → decrease)
  // ============================================
  it('should handle reserve then decrease (successful order)', () => {
    // 📝 Setup:
    // Product 1: 10 available, 0 reserved
    const productId = 1

    // 📝 Action (Order workflow):
    // 1. Customer adds to cart → reserve stock
    // reserveStock(productId, 3)
    //
    // 2. Order confirmed → decrease from available (finalize)
    // decreaseStock(productId, 3)

    // 📝 Assertion:
    // After both actions:
    // const info = getStockInfo(productId)
    // expect(info.available).toBe(7)   // 10 - 3
    // expect(info.reserved).toBe(0)    // Released
    // expect(info.sold).toBe(3)        // Sold count
  })

  it('should handle reserve then release (cancelled order)', () => {
    // 📝 Setup:
    const productId = 1

    // 📝 Action (Cancelled order workflow):
    // 1. Reserve stock
    // reserveStock(productId, 3)
    //
    // 2. Order cancelled → release stock
    // releaseStock(productId, 3)

    // 📝 Assertion:
    // Back to original state
    // const info = getStockInfo(productId)
    // expect(info.available).toBe(10)  // Back to 10
    // expect(info.reserved).toBe(0)    // No reservation
    // expect(info.sold).toBe(0)        // No sale
  })

  // ============================================
  // TEST 7: Get stock information
  // ============================================
  it('should return complete stock information', () => {
    // 📝 Setup:
    const productId = 1

    // 📝 Action:
    // const info = getStockInfo(productId)

    // 📝 Assertion:
    // expect(info).toHaveProperty('available')
    // expect(info).toHaveProperty('reserved')
    // expect(info).toHaveProperty('sold')
    // expect(info).toHaveProperty('total')
    // expect(info.total).toBe(info.available + info.reserved + info.sold)

    // 💡 Hint:
    // - Return object with all stock levels
    // - total = available + reserved + sold
  })

  it('should return stock info for new product', () => {
    // 📝 Setup:
    const newProductId = 999

    // 📝 Action:
    // const info = getStockInfo(newProductId)

    // 📝 Assertion:
    // Should have default values
    // expect(info.available).toBe(0)
    // expect(info.reserved).toBe(0)
    // expect(info.sold).toBe(0)
    // expect(info.total).toBe(0)
  })

  // ============================================
  // TEST 8: Multiple products independent tracking
  // ============================================
  it('should track inventory separately for each product', () => {
    // 📝 Setup:
    const product1 = 1
    const product2 = 2

    // 📝 Action:
    // reserveStock(product1, 3)
    // decreaseStock(product1, 2)
    // reserveStock(product2, 5)

    // 📝 Assertion:
    // const info1 = getStockInfo(product1)
    // const info2 = getStockInfo(product2)
    // expect(info1.reserved).toBe(3)
    // expect(info1.sold).toBe(2)
    // expect(info2.reserved).toBe(5)
    // expect(info2.sold).toBe(0)
  })

  // ============================================
  // TEST 9: Stock consistency
  // ============================================
  it('should maintain stock balance (total = available + reserved + sold)', () => {
    // 📝 Setup:
    const productId = 1
    // Start: available=10, reserved=0, sold=0, total=10

    // 📝 Action:
    // reserveStock(productId, 3)
    // decreaseStock(productId, 3)
    // increaseStock(productId, 5)

    // 📝 Assertion:
    // const info = getStockInfo(productId)
    // expect(info.total).toBe(info.available + info.reserved + info.sold)
  })

  // ============================================
  // TEST 10: Negative stock prevention
  // ============================================
  it('should never allow negative available stock', () => {
    // 📝 Setup:
    const productId = 1
    // Has 10 available

    // 📝 Action & Assertion:
    // Prevent decrease > available
    // expect(() => decreaseStock(productId, 15)).toThrow()
    // OR
    // expect(decreaseStock(productId, 15)).toBe(false)

    // Verify stock unchanged
    // const info = getStockInfo(productId)
    // expect(info.available).toBe(10)
  })

  it('should never allow negative reserved stock', () => {
    // 📝 Setup:
    // Product with 2 reserved
    const productId = 1

    // 📝 Action & Assertion:
    // expect(() => releaseStock(productId, 10)).toThrow()
    // Prevent release > reserved
  })

  // ============================================
  // TEST 11: Edge cases
  // ============================================
  it('should handle zero quantity operations gracefully', () => {
    // 📝 Setup:
    const productId = 1

    // 📝 Action & Assertion:
    // All should succeed without changing stock
    // expect(reserveStock(productId, 0)).toBe(true)
    // expect(releaseStock(productId, 0)).toBe(true)
    // expect(decreaseStock(productId, 0)).toBe(true)
    // expect(increaseStock(productId, 0)).toBe(true)
    //
    // const info = getStockInfo(productId)
    // Stock unchanged
  })

  it('should reject negative quantity', () => {
    // 📝 Setup:
    const productId = 1

    // 📝 Action & Assertion:
    // Negative quantities should be invalid
    // expect(() => reserveStock(productId, -5)).toThrow()
    // expect(() => decreaseStock(productId, -5)).toThrow()
  })

  // ============================================
  // TEST 12: Large quantity operations
  // ============================================
  it('should handle large quantities correctly', () => {
    // 📝 Setup:
    const productId = 1
    const largeQty = 10000

    // 📝 Action:
    // increaseStock(productId, largeQty)
    // reserveStock(productId, largeQty)

    // 📝 Assertion:
    // const info = getStockInfo(productId)
    // expect(info.total).toBe(10010)  // 10 + 10000
    // expect(info.available).toBe(0)  // All reserved
    // expect(info.reserved).toBe(10010)
  })

  // ============================================
  // TEST 13: Real-world scenario
  // ============================================
  it('should handle complex real-world inventory scenario', () => {
    // 📝 Scenario:
    // Product: Laptop (ID: 1)
    // Initial: 50 in stock
    //
    // Day 1:
    // - Customer 1 reserves 2 → available: 48, reserved: 2
    // - Customer 2 reserves 3 → available: 45, reserved: 5
    // - Customer 1 completes order → available: 46, reserved: 3, sold: 2
    // - Customer 3 cancels reservation → available: 46, reserved: 0, sold: 2
    // - Restock arrives (20 more) → available: 66, total: 70
    //
    // Expected final state:
    // available: 66, reserved: 0, sold: 2, total: 70

    const productId = 1

    // 📝 Action sequence:
    // Initial setup (product 1 has 50)
    // ...series of operations...

    // 📝 Assertion:
    // const info = getStockInfo(productId)
    // expect(info.available).toBe(66)
    // expect(info.reserved).toBe(0)
    // expect(info.sold).toBe(2)
    // expect(info.total).toBe(70)
  })
})

// ============================================
// 📚 Implementation Guide
// ============================================
//
// Data Structure:
// let inventory = {
//   1: {
//     available: 10,   // Can be reserved or sold
//     reserved: 2,     // Held for orders
//     sold: 3,         // Finalized sales
//     total: 15        // Sum of all
//   },
//   ...
// }
//
// Key Relationship:
// total = available + reserved + sold
//
// Operations Flow:
// 1. checkStock(id, qty) → Check if available >= qty
// 2. reserveStock(id, qty) → Hold for order (available--, reserved++)
// 3. At this point order can be:
//    a) Completed → decreaseStock(id, qty) (reserved--, sold++)
//    b) Cancelled → releaseStock(id, qty) (available++, reserved--)
// 4. increaseStock(id, qty) → Restock arrives (available++, total++)
//
// Validation:
// - Never allow negative values
// - All operations must maintain total = available + reserved + sold
// - Check availability before reserve/decrease
// - Error handling for invalid operations
