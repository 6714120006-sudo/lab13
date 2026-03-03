// ==========================================
// แบบฝึกหัด Lab 2: Integration Tests
// Exercise Lab 2: Write Integration Tests
// ==========================================
//
// คำสั่ง: เขียน test เพื่อทดสอบ API endpoints
// Instructions: Write tests to verify server API endpoints
//
// 💡 สิ่งที่สำคัญ:
// - Integration test ทำการ start server และ test API
// - ใช้ fetch() เพื่อ call API endpoints
// - ตรวจสอบ status code และ response data
// - ทุก test ควร setup/teardown server ให้ถูกต้อง
//
// 🎯 เป้าหมาย:
// - เข้าใจวิธีการ test API integration
// - test error handling
// - test query parameters
// - test request/response flow

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import app from '../../server/index.js'

const BASE_URL = 'http://localhost:3470'
let server

// Setup server before all tests
beforeAll(async () => {
  server = app.listen(3470, () => {
    console.log('Test server running on port 3470')
  })
  // Wait a bit for server to start
  await new Promise(resolve => setTimeout(resolve, 100))
})

// Cleanup server after all tests
afterAll(async () => {
  return new Promise(resolve => {
    if (server) {
      server.close(resolve)
    } else {
      resolve()
    }
  })
})

// ============================================
// PART 1: Products API Tests
// ============================================
describe('Exercise 2.1: Products API - GET /api/products', () => {
  // ✅ ตัวอย่าง
  it('should return all products', async () => {
    const response = await fetch(`${BASE_URL}/api/products`)
    expect(response.status).toBe(200)
    const data = await response.json()
    expect(Array.isArray(data)).toBe(true)
    expect(data.length).toBeGreaterThan(0)
  })

  // TODO 1: ทดสอบ search products with query parameter
  it('should search products by name', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: GET /api/products?q=Laptop
    // ✏️ Check: response.status === 200, data should contain "Laptop"
  })

  // TODO 2: ทดสอบ search with special characters
  it('should search products with special characters', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: ทดสอบ search ที่มี special chars เช่น & + % spaces
    // ✏️ Check: ควรจะ handle อย่างถูกต้อง
  })

  // TODO 3: ทดสอบ search ที่ไม่พบผล
  it('should return empty array for no matches', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: search สำหรับ "NONEXISTENT"
  })

  // TODO 4: ทดสอบ get product by id
  it('should get product by ID', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: GET /api/products/1
    // ✏️ Check: response.status === 200, product.id === 1
  })

  // TODO 5: ทดสอบ get non-existent product
  it('should return 404 for non-existent product', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: GET /api/products/99999
    // ✏️ Check: response.status === 404
  })
})

// ============================================
// PART 2: Cart API Tests
// ============================================
describe('Exercise 2.2: Cart API - POST/GET /api/cart', () => {
  const userId = 'test-user-' + Date.now()
  const productId = 1
  const quantity = 2

  // ✅ ตัวอย่าง
  it('should add item to cart', async () => {
    const response = await fetch(`${BASE_URL}/api/cart/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, productId, quantity })
    })
    expect(response.status).toBe(200)
    const data = await response.json()
    expect(data.items).toBeDefined()
    expect(data.items.length).toBeGreaterThan(0)
  })

  // TODO 6: ทดสอบ get cart ของ user
  it('should get user cart', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: GET /api/cart/:userId
    // ✏️ Check: response.status === 200, data.items is array
  })

  // TODO 7: ทดสอบ add item ที่มี invalid product ID
  it('should reject add with invalid product ID', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: POST /api/cart/add with productId = 99999
    // ✏️ Check: response.status should be 400 or 404
  })

  // TODO 8: ทดสอบ add item ที่มี quantity = 0
  it('should reject zero quantity', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: quantity = 0 ควร fail
  })

  // TODO 9: ทดสอบ remove item from cart
  it('should remove item from cart', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: POST /api/cart/remove
    // ✏️ Check: item ถูก remove จาก cart
  })

  // TODO 10: ทดสอบ clear entire cart
  it('should clear all items from cart', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: POST /api/cart/clear
    // ✏️ Check: cart.items.length === 0
  })
})

// ============================================
// PART 3: Orders API Tests
// ============================================
describe('Exercise 2.3: Orders API - POST/GET /api/orders', () => {
  const userId = 'order-user-' + Date.now()

  // ✅ ตัวอย่าง
  it('should create order from cart', async () => {
    // First add item to cart
    await fetch(`${BASE_URL}/api/cart/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, productId: 1, quantity: 1 })
    })

    // Then create order
    const response = await fetch(`${BASE_URL}/api/orders/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    })
    expect(response.status).toBe(200)
    const data = await response.json()
    expect(data.order).toBeDefined()
    expect(data.order.items.length).toBeGreaterThan(0)
  })

  // TODO 11: ทดสอบ create order with coupon code SAVE20
  it('should apply coupon code SAVE20 to order', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: POST /api/orders/create with { userId, couponCode: 'SAVE20' }
    // ✏️ Check: order.discount should be 20% of subtotal
  })

  // TODO 12: ทดสอบ get orders for user
  it('should get all orders for user', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: GET /api/orders/:userId
    // ✏️ Check: response is array of orders
  })

  // TODO 13: ทดสอบ get specific order by ID
  it('should get specific order by ID', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: GET /api/orders/:orderId
    // ✏️ Check: response.status === 200, order.id matches
  })

  // TODO 14: ทดสอบ create order with invalid coupon
  it('should ignore invalid coupon code', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: couponCode = "INVALID"
    // ✏️ Check: order.discount === 0
  })

  // TODO 15: ทดสอบ create order from empty cart
  it('should reject order from empty cart', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: user ที่ไม่มี items ใน cart
    // ✏️ Check: response.status === 400 or error message
  })
})

// ============================================
// PART 4: Auth API Tests
// ============================================
describe('Exercise 2.4: Auth API - POST /api/auth', () => {
  const testUser = {
    email: `test-${Date.now()}@example.com`,
    password: 'password123',
    name: 'Test User'
  }

  // ✅ ตัวอย่าง
  it('should register a new user', async () => {
    const response = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testUser)
    })
    expect(response.status).toBe(200)
    const data = await response.json()
    expect(data.user).toBeDefined()
    expect(data.user.email).toBe(testUser.email)
  })

  // TODO 16: ทดสอบ register ด้วย invalid email
  it('should reject registration with invalid email', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: email ที่ไม่ valid เช่น "notanemail"
    // ✏️ Check: response.status === 400
  })

  // TODO 17: ทดสอบ register ด้วย short password
  it('should reject registration with short password', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: password ต้องอย่างน้อย 6 ตัว
  })

  // TODO 18: ทดสอบ register ด้วย invalid name
  it('should reject registration with invalid name', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: name ต้อง 2-50 ตัว
  })

  // TODO 19: ทดสอบ login ด้วย credentials ที่ถูกต้อง
  it('should login with correct credentials', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: POST /api/auth/login ด้วย email และ password
    // ✏️ Check: response.status === 200, token ควรมี
  })

  // TODO 20: ทดสอบ login ด้วย wrong password
  it('should reject login with wrong password', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: password ผิด
    // ✏️ Check: response.status === 401 or 400
  })
})

// ============================================
// PART 5: Pagination Tests
// ============================================
describe('Exercise 2.5: Pagination - query parameters', () => {
  // TODO 21: ทดสอบ pagination page=1&limit=2
  it('should paginate products with limit', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: GET /api/products?page=1&limit=2
    // ✏️ Check: data.length === 2, data.pagination has page/limit/total
  })

  // TODO 22: ทดสอบ pagination page=2
  it('should handle page parameter', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: GET /api/products?page=2&limit=2
    // ✏️ Check: page 2 should have different products than page 1
  })

  // TODO 23: ทดสอบ invalid page number
  it('should handle invalid page number', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: page=0 หรือ page=-1
    // ✏️ Check: ควรจะ default ไป page 1
  })
})

// ============================================
// PART 6: Error Handling Tests
// ============================================
describe('Exercise 2.6: Error Handling', () => {
  // TODO 24: ทดสอบ 404 endpoint
  it('should return 404 for unknown endpoint', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: GET /api/unknown-route
    // ✏️ Check: response.status === 404
  })

  // TODO 25: ทดสอบ health check endpoint
  it('should return health status', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: GET /health
    // ✏️ Check: response.status === 200, data.success === true
  })

  // TODO 26: ทดสอบ missing required fields
  it('should reject request with missing required fields', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: POST /api/cart/add without userId
    // ✏️ Check: response.status === 400
  })

  // TODO 27: ทดสอบ invalid JSON body
  it('should reject invalid JSON', async () => {
    // เขียน test ที่นี่
    // ✏️ Hint: POST ด้วย invalid JSON
    // ✏️ Check: response.status === 400 or 500
  })
})
