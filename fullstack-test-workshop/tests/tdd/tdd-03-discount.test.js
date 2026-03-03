// ==========================================
// 🎯 TDD Lab 3: Advanced Discount Rules
// ==========================================
//
// วัตถุประสงค์ (Goal):
// Implement discount engine ใน server/data/store.js
// เพื่อให้ store สามารถ apply complex discount rules ได้
//
// 📋 วิธีทำ (How to do TDD):
// 1. รัน test → FAIL ทั้งหมด
// 2. implement ฟังก์ชัน applyDiscount()
// 3. implement discount rule handlers
// 4. รัน test → PASS ทีละตัว
//
// 🎁 ฟังก์ชันที่ต้อง implement:
// - applyDiscount(cart, discountRules) → Main function
// - Apply multiple discount types:
//   * PERCENTAGE: { type: 'percentage', value: 20 } → 20% off
//   * FIXED: { type: 'fixed', value: 500 } → 500 บาท off
//   * BOGO: { type: 'bogo', itemId: 2, buyQty: 2, freeQty: 1 } → Buy 2 get 1 free
//   * MINIMUM: { type: 'minimum', amount: 1000 } → Only apply if total >= 1000
//
// 📋 Business Rules:
// - Multiple rules can be applied (stack)
// - BOGO counts quantity of specific product only
// - Discounts can be combined but there might be limits
// - Discount can't exceed total
// - Returns: { subtotal, discount, total, appliedRules }
// - Each rule can be applied only once (or multiple if allowed)
//
// 💡 Example:
// cart = {
//   items: [
//     { productId: 1, price: 1000, quantity: 3 },  // 3000 total
//     { productId: 2, price: 500, quantity: 4 }    // 2000 total
//   ]
// }
// subtotal = 5000
//
// rules = [
//   { type: 'percentage', value: 10 },  // 10% = 500
//   { type: 'fixed', value: 200 }       // 200 off
// ]
// discount = 700
// total = 4300

import { describe, it, expect, beforeEach } from 'vitest'

// TODO: Import from server/data/store.js
// import {
//   applyDiscount
// } from '../../server/data/store.js'

describe('TDD 3: Advanced Discount Rules Engine', () => {
  // Sample cart for testing
  let sampleCart
  let sampleItems

  beforeEach(() => {
    // Reset cart before each test
    sampleItems = [
      { productId: 1, name: 'Laptop', price: 35000, quantity: 1 },
      { productId: 2, name: 'Mouse', price: 590, quantity: 2 },
      { productId: 3, name: 'Keyboard', price: 1490, quantity: 1 }
    ]
    sampleCart = { items: sampleItems }
    // subtotal = 35000 + (590*2) + 1490 = 38670
  })

  // ============================================
  // TEST 1: No discount applied
  // ============================================
  it('should return cart unchanged when no rules applied', () => {
    // 📝 Setup:
    const rules = []

    // 📝 Action:
    // const result = applyDiscount(sampleCart, rules)

    // 📝 Assertion:
    // expect(result.subtotal).toBe(38670)
    // expect(result.discount).toBe(0)
    // expect(result.total).toBe(38670)
    // expect(result.appliedRules.length).toBe(0)
  })

  // ============================================
  // TEST 2: Percentage discount
  // ============================================
  it('should apply percentage discount', () => {
    // 📝 Setup:
    const rules = [
      { type: 'percentage', value: 10 }  // 10% off
    ]

    // 📝 Action:
    // const result = applyDiscount(sampleCart, rules)

    // 📝 Assertion:
    // expect(result.subtotal).toBe(38670)
    // expect(result.discount).toBe(3867)  // 10% of 38670
    // expect(result.total).toBe(34803)    // 38670 - 3867
    // expect(result.appliedRules).toContain('percentage')

    // 💡 Hint:
    // - Calculate: discount = subtotal * (value / 100)
    // - Round result
  })

  it('should apply 20% percentage discount', () => {
    // 📝 Setup:
    const rules = [
      { type: 'percentage', value: 20 }  // 20% off
    ]

    // 📝 Action:
    // const result = applyDiscount(sampleCart, rules)

    // 📝 Assertion:
    // expect(result.discount).toBe(7734)  // 20% of 38670
    // expect(result.total).toBe(30936)
  })

  // ============================================
  // TEST 3: Fixed amount discount
  // ============================================
  it('should apply fixed amount discount', () => {
    // 📝 Setup:
    const rules = [
      { type: 'fixed', value: 1000 }  // 1000 บาท off
    ]

    // 📝 Action:
    // const result = applyDiscount(sampleCart, rules)

    // 📝 Assertion:
    // expect(result.subtotal).toBe(38670)
    // expect(result.discount).toBe(1000)
    // expect(result.total).toBe(37670)
    // expect(result.appliedRules).toContain('fixed')
  })

  // ============================================
  // TEST 4: Minimum purchase requirement
  // ============================================
  it('should apply discount only if minimum purchase met', () => {
    // 📝 Setup:
    const highMinimumRules = [
      { type: 'minimum', amount: 50000 },  // Requires 50000 (cart is only 38670)
      { type: 'percentage', value: 10 }
    ]

    // 📝 Action:
    // const result = applyDiscount(sampleCart, highMinimumRules)

    // 📝 Assertion:
    // expect(result.discount).toBe(0)  // Minimum not met, no discount
    // expect(result.total).toBe(38670)

    // 💡 Hint:
    // - Check if subtotal >= minimum amount
    // - Only apply if condition met
  })

  it('should apply discount when minimum purchase is met', () => {
    // 📝 Setup:
    const acceptableMinimumRules = [
      { type: 'minimum', amount: 30000 },  // Cart is 38670
      { type: 'percentage', value: 10 }
    ]

    // 📝 Action:
    // const result = applyDiscount(sampleCart, acceptableMinimumRules)

    // 📝 Assertion:
    // expect(result.discount).toBe(3867)  // Minimum met, discount applied
  })

  // ============================================
  // TEST 5: Buy 2 Get 1 Free (BOGO)
  // ============================================
  it('should apply buy 2 get 1 free discount', () => {
    // 📝 Setup:
    // Cart has:
    // - Item 1: qty 1 @ 35000
    // - Item 2: qty 2 @ 590 each (1180 total)
    // - Item 3: qty 1 @ 1490
    // Total = 38670
    //
    // Apply BOGO on item 2: buy 2 get 1 free
    // Since qty = 2, we get 1 free = 590 discount

    const bogoRules = [
      {
        type: 'bogo',
        productId: 2,
        buyQty: 2,
        freeQty: 1  // For every 2 bought, 1 free
      }
    ]

    // 📝 Action:
    // const result = applyDiscount(sampleCart, bogoRules)

    // 📝 Assertion:
    // expect(result.discount).toBe(590)  // 1 item of 590
    // expect(result.total).toBe(38080)   // 38670 - 590

    // 💡 Hint:
    // - Find item by productId
    // - Calculate: (quantity / buyQty) * freeQty = free items
    // - discount = free items * price
    // - If qty < buyQty, no free items
  })

  it('should not apply BOGO if quantity insufficient', () => {
    // 📝 Setup:
    // Item 2 has qty 2
    // Apply BOGO: buy 3 get 1 free (need 3 to qualify)
    const bogoRules = [
      {
        type: 'bogo',
        productId: 2,
        buyQty: 3,  // Need 3, but only have 2
        freeQty: 1
      }
    ]

    // 📝 Action:
    // const result = applyDiscount(sampleCart, bogoRules)

    // 📝 Assertion:
    // expect(result.discount).toBe(0)  // Not enough qty
    // expect(result.total).toBe(38670)
  })

  it('should apply BOGO multiple times if applicable', () => {
    // 📝 Setup:
    // Item has qty 5
    // Apply BOGO: buy 2 get 1 free
    // Can apply 2 times (2*2=4, get 2 free), 1 left over

    const cartWithMore = {
      items: [
        { productId: 1, name: 'Item', price: 100, quantity: 5 }
      ]
    }
    // Subtotal = 500

    const bogoRules = [
      {
        type: 'bogo',
        productId: 1,
        buyQty: 2,
        freeQty: 1
      }
    ]

    // 📝 Action:
    // const result = applyDiscount(cartWithMore, bogoRules)

    // 📝 Assertion:
    // Free items = Math.floor(5 / 2) * 1 = 2
    // expect(result.discount).toBe(200)  // 2 items @ 100
    // expect(result.total).toBe(300)
  })

  // ============================================
  // TEST 6: Combine multiple discount rules
  // ============================================
  it('should stack multiple discount rules', () => {
    // 📝 Setup:
    // Subtotal: 38670
    // Rule 1: 10% off = 3867
    // Rule 2: Fixed 1000 off = 1000
    // Total discount = 4867

    const multiRules = [
      { type: 'percentage', value: 10 },
      { type: 'fixed', value: 1000 }
    ]

    // 📝 Action:
    // const result = applyDiscount(sampleCart, multiRules)

    // 📝 Assertion:
    // expect(result.discount).toBe(4867)  // 3867 + 1000
    // expect(result.total).toBe(33803)    // 38670 - 4867
    // expect(result.appliedRules.length).toBe(2)

    // 💡 Hint:
    // - Apply rules sequentially or calculate independently
    // - Sum all discounts
  })

  it('should combine percentage and BOGO discounts', () => {
    // 📝 Setup:
    // Subtotal: 38670
    // BOGO on item 2 (qty 2): 590 discount
    // Then 10% on remaining: (38670 - 590) * 0.10 = 3808
    // Total: 4398

    const combinedRules = [
      { type: 'bogo', productId: 2, buyQty: 2, freeQty: 1 },
      { type: 'percentage', value: 10 }
    ]

    // 📝 Action:
    // const result = applyDiscount(sampleCart, combinedRules)

    // 📝 Assertion:
    // Depends on implementation order
    // But should be around 4398
  })

  // ============================================
  // TEST 7: Discount cap (can't exceed total)
  // ============================================
  it('should not allow discount to exceed subtotal', () => {
    // 📝 Setup:
    // Subtotal: 38670
    // Rules: 50% + 60% = 110%
    // Should cap at 100%

    const excessiveRules = [
      { type: 'percentage', value: 50 },
      { type: 'percentage', value: 60 }
    ]

    // 📝 Action:
    // const result = applyDiscount(sampleCart, excessiveRules)

    // 📝 Assertion:
    // expect(result.discount).toBeLessThanOrEqual(result.subtotal)
    // expect(result.total).toBeGreaterThanOrEqual(0)
  })

  it('should cap discount at subtotal amount', () => {
    // 📝 Setup:
    // Subtotal: 38670
    // Fixed discount: 100000 (too much)

    const hugeFix = [
      { type: 'fixed', value: 100000 }
    ]

    // 📝 Action:
    // const result = applyDiscount(sampleCart, hugeFix)

    // 📝 Assertion:
    // expect(result.discount).toBe(38670)  // Capped at subtotal
    // expect(result.total).toBe(0)
  })

  // ============================================
  // TEST 8: Discount with percentage validation
  // ============================================
  it('should reject percentage > 100', () => {
    // 📝 Setup:
    const invalidRules = [
      { type: 'percentage', value: 150 }
    ]

    // 📝 Action & Assertion:
    // expect(() => applyDiscount(sampleCart, invalidRules)).toThrow()
    // OR
    // const result = applyDiscount(sampleCart, invalidRules)
    // expect(result.discount).toBe(0)  // Invalid rule ignored
  })

  it('should reject negative percentage', () => {
    // 📝 Setup:
    const negativeRules = [
      { type: 'percentage', value: -10 }
    ]

    // 📝 Action & Assertion:
    // expect(() => applyDiscount(sampleCart, negativeRules)).toThrow()
  })

  // ============================================
  // TEST 9: Empty cart
  // ============================================
  it('should handle empty cart', () => {
    // 📝 Setup:
    const emptyCart = { items: [] }
    const rules = [
      { type: 'percentage', value: 10 }
    ]

    // 📝 Action:
    // const result = applyDiscount(emptyCart, rules)

    // 📝 Assertion:
    // expect(result.subtotal).toBe(0)
    // expect(result.discount).toBe(0)
    // expect(result.total).toBe(0)
  })

  // ============================================
  // TEST 10: Unknown rule type
  // ============================================
  it('should ignore unknown discount rule types', () => {
    // 📝 Setup:
    const unknownRules = [
      { type: 'unknown', value: 100 },
      { type: 'percentage', value: 10 }
    ]

    // 📝 Action:
    // const result = applyDiscount(sampleCart, unknownRules)

    // 📝 Assertion:
    // expect(result.discount).toBe(3867)  // Only percentage applied
    // expect(result.appliedRules).toContain('percentage')
    // expect(result.appliedRules).not.toContain('unknown')
  })

  // ============================================
  // TEST 11: Duplicate rule application
  // ============================================
  it('should apply same rule type only once (or allow multiple)', () => {
    // 📝 Setup - decide based on business logic:
    // Option A: Apply same rule twice
    // Option B: Apply only once
    //
    // This test depends on your business requirements
    const duplicateRules = [
      { type: 'fixed', value: 500 },
      { type: 'fixed', value: 500 }
    ]

    // 📝 Action:
    // const result = applyDiscount(sampleCart, duplicateRules)

    // 📝 Assertion:
    // Option A: Both applied
    // expect(result.discount).toBe(1000)
    //
    // Option B: Only one applied
    // expect(result.discount).toBe(500)
  })

  // ============================================
  // TEST 12: Complex real-world scenario
  // ============================================
  it('should handle complex real-world discount scenario', () => {
    // 📝 Setup:
    // Promotion:
    // - Buy 2 mice get 1 free (BOGO)
    // - Plus 15% off entire order
    // - Minimum purchase 10000
    //
    // Cart: 38670 (qualifies for minimum)
    // Item 2 (Mouse): qty 2 @ 590
    //   BOGO discount: 590
    // Subtotal after BOGO: 38080
    // 15% off: 5712
    // Total discount: 6302
    // Final total: 32368

    const promotionalRules = [
      { type: 'minimum', amount: 10000 },
      { type: 'bogo', productId: 2, buyQty: 2, freeQty: 1 },
      { type: 'percentage', value: 15 }
    ]

    // 📝 Action:
    // const result = applyDiscount(sampleCart, promotionalRules)

    // 📝 Assertion:
    // Exact amount depends on calculation order
    // But should show:
    // expect(result.subtotal).toBe(38670)
    // expect(result.discount).toBeGreaterThan(0)
    // expect(result.total).toBeLessThan(result.subtotal)
    // expect(result.appliedRules.length).toBe(3)
  })
})

// ============================================
// 📚 Implementation Guide
// ============================================
//
// Structure:
// function applyDiscount(cart, rules) {
//   const subtotal = calculateSubtotal(cart.items)
//   let totalDiscount = 0
//   const appliedRules = []
//
//   for (const rule of rules) {
//     let discount = 0
//     switch(rule.type) {
//       case 'percentage':
//         discount = calculatePercentageDiscount(subtotal, rule.value)
//         break
//       case 'fixed':
//         discount = Math.min(rule.value, subtotal)
//         break
//       case 'bogo':
//         discount = calculateBogoDiscount(cart.items, rule)
//         break
//       case 'minimum':
//         if (subtotal >= rule.amount) {
//           continue to next rule
//         }
//     }
//     totalDiscount += discount
//     appliedRules.push(rule.type)
//   }
//
//   return {
//     subtotal,
//     discount: Math.min(totalDiscount, subtotal),
//     total: subtotal - Math.min(totalDiscount, subtotal),
//     appliedRules
//   }
// }
