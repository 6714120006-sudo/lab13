import { describe, it, expect, beforeEach } from 'vitest'
import * as store from '../../server/data/store.js'

describe('Data Store Module', () => {
  // ========================================
  // Helper function to reset store state
  // ========================================
  beforeEach(() => {
    // ล้างข้อมูล users, carts, orders
    // Reset users, carts, orders for test isolation
    // Note: We need to clear the internal state
    // Since store uses module-level variables, we'll test with fresh state
  })

  // ========================================
  // getProducts Tests
  // ========================================
  describe('getProducts', () => {
    // ทดสอบ: ส่งคืน 5 สินค้า
    // Test: Returns 5 products
    it('should return 5 products', () => {
      const products = store.getProducts()
      expect(products.length).toBe(5)
    })

    // ทดสอบ: ทุกสินค้ามี id, name, price, description
    // Test: All products have required properties
    it('should have all required properties', () => {
      const products = store.getProducts()

      products.forEach((product) => {
        expect(product).toHaveProperty('id')
        expect(product).toHaveProperty('name')
        expect(product).toHaveProperty('price')
        expect(product).toHaveProperty('description')
      })
    })

    // ทดสอบ: ทุกสินค้ามี id ที่ไม่ซ้ำกัน
    // Test: All products have unique IDs
    it('should have unique product IDs', () => {
      const products = store.getProducts()
      const ids = products.map((p) => p.id)
      const uniqueIds = new Set(ids)

      expect(uniqueIds.size).toBe(products.length)
    })

    // ทดสอบ: ราคาเป็นจำนวนบวก
    // Test: All prices are positive numbers
    it('should have positive prices', () => {
      const products = store.getProducts()

      products.forEach((product) => {
        expect(product.price).toBeGreaterThan(0)
      })
    })

    // ทดสอบ: สินค้าเฉพาะอย่าง
    // Test: Specific product data
    it('should contain expected products', () => {
      const products = store.getProducts()
      const laptop = products.find((p) => p.name === 'Laptop')
      const mouse = products.find((p) => p.name === 'Mouse')

      expect(laptop).toBeTruthy()
      expect(mouse).toBeTruthy()
      expect(laptop.price).toBe(35000)
      expect(mouse.price).toBe(590)
    })
  })

  // ========================================
  // getProductById Tests
  // ========================================
  describe('getProductById', () => {
    // ทดสอบ: ค้นหาสินค้าตาม ID ที่ถูกต้อง
    // Test: Get product with valid ID
    it('should return product for valid ID', () => {
      const product = store.getProductById(1)

      expect(product).toBeTruthy()
      expect(product.id).toBe(1)
      expect(product.name).toBe('Laptop')
    })

    // ทดสอบ: ค้นหาสินค้าตาม ID ที่ไม่มีอยู่
    // Test: Get product with invalid ID
    it('should return undefined for invalid ID', () => {
      const product = store.getProductById(999)

      expect(product).toBeUndefined()
    })

    // ทดสอบ: ค้นหาสินค้าด้วย string ID
    // Test: Get product with string ID (should parse)
    it('should parse string ID correctly', () => {
      const product = store.getProductById('2')

      expect(product).toBeTruthy()
      expect(product.id).toBe(2)
      expect(product.name).toBe('Mouse')
    })

    // ทดสอบ: ค้นหาสินค้าทั้ง 5 อัน
    // Test: Get all products by ID
    it('should find all 5 products by ID', () => {
      for (let id = 1; id <= 5; id++) {
        const product = store.getProductById(id)
        expect(product).toBeTruthy()
        expect(product.id).toBe(id)
      }
    })
  })

  // ========================================
  // searchProducts Tests
  // ========================================
  describe('searchProducts', () => {
    // ทดสอบ: ค้นหา "Laptop"
    // Test: Search for "Laptop"
    it('should find products matching query', () => {
      const results = store.searchProducts('Laptop')

      expect(results.length).toBe(1)
      expect(results[0].name).toBe('Laptop')
    })

    // ทดสอบ: ค้นหาที่ไม่พบ
    // Test: Search with no matches
    it('should return empty array for no matches', () => {
      const results = store.searchProducts('NonexistentProduct')

      expect(results.length).toBe(0)
    })

    // ทดสอบ: ค้นหาไม่ระบุหรือ null
    // Test: Search with empty/null query
    it('should return all products for empty query', () => {
      expect(store.searchProducts('')).toEqual(store.getProducts())
      expect(store.searchProducts(null)).toEqual(store.getProducts())
      expect(store.searchProducts(undefined)).toEqual(store.getProducts())
    })

    // ทดสอบ: ค้นหาที่ไม่สนใจตัวพิมพ์ใหญ่-เล็ก
    // Test: Case insensitive search
    it('should be case insensitive', () => {
      const lowercase = store.searchProducts('laptop')
      const uppercase = store.searchProducts('LAPTOP')
      const mixed = store.searchProducts('LaPtOp')

      expect(lowercase).toEqual(store.searchProducts('Laptop'))
      expect(uppercase).toEqual(store.searchProducts('Laptop'))
      expect(mixed).toEqual(store.searchProducts('Laptop'))
    })

    // ทดสอบ: ค้นหาบางส่วนของชื่อ
    // Test: Partial word search
    it('should find products with partial matching', () => {
      const results = store.searchProducts('board')

      // Keyboard should be found
      expect(results.find((p) => p.name.includes('Keyboard'))).toBeTruthy()
    })

    // ทดสอบ: ค้นหา "mouse"
    // Test: Search for "Mouse"
    it('should find Mouse product', () => {
      const results = store.searchProducts('Mouse')

      expect(results.length).toBe(1)
      expect(results[0].name).toBe('Mouse')
    })
  })

  // ========================================
  // createUser & findUserByEmail Tests
  // ========================================
  describe('createUser & findUserByEmail', () => {
    // ทดสอบ: สร้างและค้นหา user สำเร็จ
    // Test: Create and find user successfully
    it('should create user and find by email', () => {
      const userData = { name: 'John Doe', email: 'john@example.com', passwordHash: 'hashed' }
      const user = store.createUser(userData)

      expect(user.id).toBeTruthy()
      expect(user.name).toBe('John Doe')
      expect(user.email).toBe('john@example.com')
      expect(user.createdAt).toBeTruthy()

      const foundUser = store.findUserByEmail('john@example.com')
      expect(foundUser).toEqual(user)
    })

    // ทดสอบ: ค้นหา user ที่ไม่มีอยู่
    // Test: Find non-existent user
    it('should return undefined for non-existent email', () => {
      const user = store.findUserByEmail('nonexistent@example.com')

      expect(user).toBeUndefined()
    })

    // ทดสอบ: สร้าง user หลายคน
    // Test: Create multiple users
    it('should create multiple users with unique IDs', () => {
      const user1 = store.createUser({ name: 'User1', email: 'user1@test.com', passwordHash: 'hash1' })
      const user2 = store.createUser({ name: 'User2', email: 'user2@test.com', passwordHash: 'hash2' })

      expect(user1.id).not.toBe(user2.id)
      expect(store.findUserByEmail('user1@test.com').id).toBe(user1.id)
      expect(store.findUserByEmail('user2@test.com').id).toBe(user2.id)
    })

    // ทดสอบ: user มีข้อมูล createdAt
    // Test: User has createdAt timestamp
    it('should include createdAt timestamp', () => {
      const user = store.createUser({ name: 'Test', email: 'test@example.com', passwordHash: 'hash' })

      expect(user.createdAt).toBeTruthy()
      expect(typeof user.createdAt).toBe('string')
    })
  })

  // ========================================
  // getCart & addToCart Tests
  // ========================================
  describe('getCart & addToCart', () => {
    // ทดสอบ: ตะกร้าว่างของ user ใหม่
    // Test: Empty cart for new user
    it('should return empty cart for new user', () => {
      const cart = store.getCart(9999)

      expect(cart).toBeTruthy()
      expect(cart.items).toBeDefined()
      expect(cart.items.length).toBe(0)
    })

    // ทดสอบ: เพิ่มสินค้าในตะกร้า
    // Test: Add item to cart
    it('should add item to cart', () => {
      const userId = 1
      const productId = 1
      const cart = store.addToCart(userId, productId, 1)

      expect(cart.items.length).toBe(1)
      expect(cart.items[0].productId).toBe(productId)
      expect(cart.items[0].quantity).toBe(1)
    })

    // ทดสอบ: เพิ่มสินค้าเดียวกัน (เพิ่ม quantity)
    // Test: Add same item increases quantity
    it('should increase quantity when adding same item', () => {
      const userId = 2
      const productId = 2
      const cart1 = store.addToCart(userId, productId, 2)

      expect(cart1.items.length).toBe(1)
      expect(cart1.items[0].quantity).toBe(2)

      const cart2 = store.addToCart(userId, productId, 3)

      expect(cart2.items.length).toBe(1)
      expect(cart2.items[0].quantity).toBe(5)
    })

    // ทดสอบ: เพิ่มสินค้าที่ไม่มีอยู่
    // Test: Add non-existent product
    it('should return null for non-existent product', () => {
      const result = store.addToCart(1, 999, 1)

      expect(result).toBeNull()
    })

    // ทดสอบ: item มีข้อมูล name และ price
    // Test: Cart item has name and price
    it('should include product name and price in cart item', () => {
      const cart = store.addToCart(3, 3, 1)

      expect(cart.items[0].name).toBe('Keyboard')
      expect(cart.items[0].price).toBe(1490)
    })

    // ทดสอบ: เพิ่มสินค้าต่างๆ
    // Test: Add multiple different items
    it('should add multiple different items', () => {
      const userId = 4
      store.addToCart(userId, 1, 1)
      store.addToCart(userId, 2, 1)
      const cart = store.addToCart(userId, 3, 1)

      expect(cart.items.length).toBe(3)
    })
  })

  // ========================================
  // updateCartItem Tests
  // ========================================
  describe('updateCartItem', () => {
    // ทดสอบ: อัพเดต quantity
    // Test: Update item quantity
    it('should update item quantity', () => {
      const userId = 10
      store.addToCart(userId, 1, 2)
      const cart = store.updateCartItem(userId, 1, 5)

      expect(cart.items[0].quantity).toBe(5)
    })

    // ทดสอบ: ลบสินค้าด้วยการตั้ง quantity <= 0
    // Test: Remove item by setting quantity to 0
    it('should remove item when quantity set to 0', () => {
      const userId = 11
      store.addToCart(userId, 1, 2)
      const cart = store.updateCartItem(userId, 1, 0)

      expect(cart.items.length).toBe(0)
    })

    // ทดสอบ: ลบสินค้าด้วยการตั้ง quantity เป็นลบ
    // Test: Remove item when quantity set to negative
    it('should remove item when quantity set to negative', () => {
      const userId = 12
      store.addToCart(userId, 1, 2)
      const cart = store.updateCartItem(userId, 1, -1)

      expect(cart.items.length).toBe(0)
    })

    // ทดสอบ: อัพเดตสินค้าที่ไม่มี
    // Test: Update non-existent item returns null
    it('should return null for non-existent item', () => {
      const result = store.updateCartItem(13, 999, 5)

      expect(result).toBeNull()
    })
  })

  // ========================================
  // removeFromCart Tests
  // ========================================
  describe('removeFromCart', () => {
    // ทดสอบ: ลบสินค้าจากตะกร้า
    // Test: Remove item from cart
    it('should remove item from cart', () => {
      const userId = 20
      store.addToCart(userId, 1, 1)
      store.addToCart(userId, 2, 1)
      const cart = store.removeFromCart(userId, 1)

      expect(cart.items.length).toBe(1)
      expect(cart.items[0].productId).toBe(2)
    })

    // ทดสอบ: ลบสินค้าสุดท้าย
    // Test: Remove last item from cart
    it('should remove last item from cart', () => {
      const userId = 21
      store.addToCart(userId, 1, 1)
      const cart = store.removeFromCart(userId, 1)

      expect(cart.items.length).toBe(0)
    })

    // ทดสอบ: ลบสินค้าที่ไม่มี
    // Test: Remove non-existent item
    it('should not fail when removing non-existent item', () => {
      const userId = 22
      store.addToCart(userId, 1, 1)
      const cart = store.removeFromCart(userId, 999)

      expect(cart.items.length).toBe(1)
    })
  })

  // ========================================
  // clearCart Tests
  // ========================================
  describe('clearCart', () => {
    // ทดสอบ: ล้างตะกร้าทั้งหมด
    // Test: Clear entire cart
    it('should clear all items from cart', () => {
      const userId = 30
      store.addToCart(userId, 1, 1)
      store.addToCart(userId, 2, 1)
      store.addToCart(userId, 3, 1)
      const cart = store.clearCart(userId)

      expect(cart.items.length).toBe(0)
    })

    // ทดสอบ: ล้างตะกร้าว่าง
    // Test: Clear already empty cart
    it('should handle clearing empty cart', () => {
      const userId = 31
      const cart = store.clearCart(userId)

      expect(cart.items.length).toBe(0)
    })
  })

  // ========================================
  // createOrder & getOrdersByUser Tests
  // ========================================
  describe('createOrder & getOrdersByUser', () => {
    // ทดสอบ: สร้างคำสั่งซื้อ
    // Test: Create order successfully
    it('should create order successfully', () => {
      const userId = 40
      const orderData = {
        items: [{ productId: 1, name: 'Laptop', price: 35000, quantity: 1 }],
        subtotal: 35000,
        discount: 3500,
        total: 31500,
        couponCode: 'SAVE10'
      }
      const order = store.createOrder(userId, orderData)

      expect(order.id).toBeTruthy()
      expect(order.userId).toBe(userId)
      expect(order.total).toBe(31500)
      expect(order.status).toBe('pending')
      expect(order.createdAt).toBeTruthy()
    })

    // ทดสอบ: ค้นหาคำสั่งซื้อของ user
    // Test: Get orders for user
    it('should retrieve user orders', () => {
      const userId = 41
      const order1 = store.createOrder(userId, {
        items: [{ productId: 1, name: 'Laptop', price: 35000, quantity: 1 }],
        subtotal: 35000,
        discount: 0,
        total: 35000
      })
      const order2 = store.createOrder(userId, {
        items: [{ productId: 2, name: 'Mouse', price: 590, quantity: 2 }],
        subtotal: 1180,
        discount: 0,
        total: 1180
      })

      const orders = store.getOrdersByUser(userId)

      expect(orders.length).toBe(2)
      expect(orders.find((o) => o.id === order1.id)).toBeTruthy()
      expect(orders.find((o) => o.id === order2.id)).toBeTruthy()
    })

    // ทดสอบ: ค้นหาคำสั่งซื้อของ user ที่ไม่มีคำสั่ง
    // Test: Get orders for user with no orders
    it('should return empty array for user with no orders', () => {
      const orders = store.getOrdersByUser(9999)

      expect(orders.length).toBe(0)
    })

    // ทดสอบ: คำสั่งซื้อเฉพาะผู้ใช้
    // Test: Orders belong to correct user
    it('should not return orders from other users', () => {
      const user1 = 42
      const user2 = 43
      store.createOrder(user1, {
        items: [{ productId: 1, name: 'Laptop', price: 35000, quantity: 1 }],
        subtotal: 35000,
        discount: 0,
        total: 35000
      })
      store.createOrder(user2, {
        items: [{ productId: 2, name: 'Mouse', price: 590, quantity: 1 }],
        subtotal: 590,
        discount: 0,
        total: 590
      })

      const user1Orders = store.getOrdersByUser(user1)
      const user2Orders = store.getOrdersByUser(user2)

      expect(user1Orders.length).toBe(1)
      expect(user2Orders.length).toBe(1)
      expect(user1Orders[0].total).toBe(35000)
      expect(user2Orders[0].total).toBe(590)
    })

    // ทดสอบ: คำสั่งซื้อมี items
    // Test: Order contains items array
    it('should preserve items in order', () => {
      const userId = 44
      const items = [
        { productId: 1, name: 'Laptop', price: 35000, quantity: 1 },
        { productId: 2, name: 'Mouse', price: 590, quantity: 2 }
      ]
      const order = store.createOrder(userId, {
        items,
        subtotal: 36180,
        discount: 0,
        total: 36180
      })

      expect(order.items).toEqual(items)
      expect(order.items.length).toBe(2)
    })

    // ทดสอบ: couponCode optional
    // Test: Coupon code is optional
    it('should handle orders without coupon code', () => {
      const userId = 45
      const order = store.createOrder(userId, {
        items: [{ productId: 1, name: 'Laptop', price: 35000, quantity: 1 }],
        subtotal: 35000,
        discount: 0,
        total: 35000
      })

      expect(order.couponCode).toBeNull()
    })
  })
})
