// Integration tests for Cart API
// ทดสอบ API รถเข็นสินค้า

import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import app from '../../server/index.js';

let server;
const API_BASE = 'http://localhost:3458/api';

describe('Cart API - Integration Tests', () => {
  let authToken;
  let userId;
  let productId = 1; // ใช้สินค้า ID แรก

  beforeAll(async () => {
    // เริ่มเซิร์ฟเวอร์บนพอร์ต 3458
    // Start server on port 3458
    return new Promise(async (resolve, reject) => {
      server = app.listen(3458, async () => {
        console.log('Test server started on port 3458');

        try {
          // สมัครสมาชิกและล็อกอินเพื่อสร้าง token
          // Register and login to get auth token
          const registerResponse = await fetch(`${API_BASE}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: 'Cart Test User',
              email: 'cart-test@example.com',
              password: 'password123'
            })
          });

          const registerData = await registerResponse.json();
          authToken = registerData.token;
          userId = registerData.user.id;

          resolve();
        } catch (error) {
          reject(error);
        }
      });
      server.on('error', reject);
    });
  });

  afterAll(async () => {
    // ปิดเซิร์ฟเวอร์หลังจากทดสอบเสร็จ
    // Close server after tests complete
    return new Promise((resolve) => {
      server.close(() => {
        console.log('Test server closed');
        resolve();
      });
    });
  });

  describe('POST /api/cart', () => {
    it('should add item to cart with valid token', async () => {
      // ตรวจสอบการเพิ่มสินค้าในรถเข็น
      const response = await fetch(`${API_BASE}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          productId,
          quantity: 2
        })
      });

      expect(response.status).toBe(200);
      const json = await response.json();

      expect(json.success).toBe(true);
      expect(json.message).toContain('added to cart');
      expect(json.cart).toBeDefined();
      expect(Array.isArray(json.cart.items)).toBe(true);
      expect(json.cart.items.length).toBe(1);
      expect(json.cart.items[0].productId).toBe(productId);
      expect(json.cart.items[0].quantity).toBe(2);
    });

    it('should return 401 when adding to cart without token', async () => {
      // ตรวจสอบ 401 เมื่อไม่มี token
      const response = await fetch(`${API_BASE}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId,
          quantity: 1
        })
      });

      expect(response.status).toBe(401);
      const json = await response.json();
      expect(json.success).toBe(false);
    });

    it('should return 400 with invalid product id', async () => {
      // ตรวจสอบ 400 เมื่อ product ID ไม่ถูกต้อง
      const response = await fetch(`${API_BASE}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          productId: 'invalid',
          quantity: 1
        })
      });

      expect(response.status).toBe(400);
      const json = await response.json();
      expect(json.success).toBe(false);
    });

    it('should return 400 with invalid quantity', async () => {
      // ตรวจสอบ 400 เมื่อจำนวนไม่ถูกต้อง
      const response = await fetch(`${API_BASE}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          productId,
          quantity: -1
        })
      });

      expect(response.status).toBe(400);
      const json = await response.json();
      expect(json.success).toBe(false);
    });

    it('should return 404 for non-existent product', async () => {
      // ตรวจสอบ 404 เมื่อสินค้าไม่พบ
      const response = await fetch(`${API_BASE}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          productId: 999,
          quantity: 1
        })
      });

      expect(response.status).toBe(404);
      const json = await response.json();
      expect(json.success).toBe(false);
    });
  });

  describe('GET /api/cart', () => {
    it('should return cart items with valid token', async () => {
      // ตรวจสอบการดึงรถเข็น
      // ก่อนอื่นเพิ่มสินค้า
      await fetch(`${API_BASE}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          productId: 2,
          quantity: 1
        })
      });

      // ดึงรถเข็น
      const response = await fetch(`${API_BASE}/cart`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      });

      expect(response.status).toBe(200);
      const json = await response.json();

      expect(json.success).toBe(true);
      expect(json.cart).toBeDefined();
      expect(json.cart.items).toBeDefined();
      expect(Array.isArray(json.cart.items)).toBe(true);
      expect(json.cart.itemCount).toBeDefined();
      expect(json.cart.total).toBeDefined();

      // ตรวจสอบว่าแต่ละ item มีข้อมูลที่ถูกต้อง
      json.cart.items.forEach(item => {
        expect(item).toHaveProperty('productId');
        expect(item).toHaveProperty('quantity');
        expect(item).toHaveProperty('price');
        expect(item).toHaveProperty('subtotal');
      });
    });

    it('should return 401 without token', async () => {
      // ตรวจสอบ 401 เมื่อไม่มี token
      const response = await fetch(`${API_BASE}/cart`);

      expect(response.status).toBe(401);
      const json = await response.json();
      expect(json.success).toBe(false);
    });
  });

  describe('PUT /api/cart/:productId', () => {
    it('should update item quantity in cart', async () => {
      // ตรวจสอบการปรับปรุงจำนวนสินค้า
      const response = await fetch(`${API_BASE}/cart/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          quantity: 5
        })
      });

      expect(response.status).toBe(200);
      const json = await response.json();

      expect(json.success).toBe(true);
      expect(json.message).toContain('Cart updated');

      // ตรวจสอบว่าจำนวนได้อัปเดต
      const cartItem = json.cart.items.find(item => item.productId === productId);
      expect(cartItem).toBeDefined();
      expect(cartItem.quantity).toBe(5);
    });

    it('should return 401 without token', async () => {
      // ตรวจสอบ 401 เมื่อไม่มี token
      const response = await fetch(`${API_BASE}/cart/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: 1 })
      });

      expect(response.status).toBe(401);
    });

    it('should return 404 when item not in cart', async () => {
      // ตรวจสอบ 404 เมื่อสินค้าไม่มีในรถเข็น
      const response = await fetch(`${API_BASE}/cart/999`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({ quantity: 1 })
      });

      expect(response.status).toBe(404);
      const json = await response.json();
      expect(json.success).toBe(false);
    });
  });

  describe('DELETE /api/cart/:productId', () => {
    it('should remove item from cart', async () => {
      // ตรวจสอบการลบสินค้าออกจากรถเข็น
      // ก่อนอื่นเพิ่มสินค้า
      await fetch(`${API_BASE}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          productId: 3,
          quantity: 1
        })
      });

      // ลบสินค้า
      const response = await fetch(`${API_BASE}/cart/3`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${authToken}` }
      });

      expect(response.status).toBe(200);
      const json = await response.json();

      expect(json.success).toBe(true);
      expect(json.message).toContain('removed from cart');

      // ตรวจสอบว่าสินค้านี้ไม่มีในรถเข็นแล้ว
      const remainingItem = json.cart.items.find(item => item.productId === 3);
      expect(remainingItem).toBeUndefined();
    });

    it('should return 401 without token', async () => {
      // ตรวจสอบ 401 เมื่อไม่มี token
      const response = await fetch(`${API_BASE}/cart/${productId}`, {
        method: 'DELETE'
      });

      expect(response.status).toBe(401);
    });

    it('should return 404 when item not in cart', async () => {
      // ตรวจสอบ 404 เมื่อสินค้าไม่มีในรถเข็น
      const response = await fetch(`${API_BASE}/cart/999`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${authToken}` }
      });

      expect(response.status).toBe(404);
      const json = await response.json();
      expect(json.success).toBe(false);
    });
  });
});
