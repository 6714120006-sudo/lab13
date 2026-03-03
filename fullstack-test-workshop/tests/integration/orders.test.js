// Integration tests for Orders API
// ทดสอบ API คำสั่งซื้อ

import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import app from '../../server/index.js';

let server;
const API_BASE = 'http://localhost:3459/api';

describe('Orders API - Integration Tests', () => {
  let authToken;
  let userId;
  let orderId;

  beforeAll(async () => {
    // เริ่มเซิร์ฟเวอร์บนพอร์ต 3459
    // Start server on port 3459
    return new Promise(async (resolve, reject) => {
      server = app.listen(3459, async () => {
        console.log('Test server started on port 3459');

        try {
          // สมัครสมาชิก
          // Register user
          const registerResponse = await fetch(`${API_BASE}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: 'Orders Test User',
              email: 'orders-test@example.com',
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

  describe('POST /api/orders', () => {
    it('should create order from cart items', async () => {
      // ตรวจสอบการสร้างคำสั่งซื้อจากรถเข็น
      // เพิ่มสินค้าในรถเข็น
      await fetch(`${API_BASE}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          productId: 1,
          quantity: 2
        })
      });

      // สร้างคำสั่งซื้อ
      const response = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({})
      });

      expect(response.status).toBe(201);
      const json = await response.json();

      expect(json.success).toBe(true);
      expect(json.message).toContain('Order created');
      expect(json.order).toBeDefined();
      expect(json.order.id).toBeDefined();
      expect(json.order.items).toBeDefined();
      expect(Array.isArray(json.order.items)).toBe(true);
      expect(json.order.subtotal).toBeDefined();
      expect(json.order.discount).toBe(0);
      expect(json.order.total).toBeDefined();
      expect(json.order.status).toBe('pending');
      expect(json.order.createdAt).toBeDefined();

      orderId = json.order.id;
    });

    it('should apply 10% discount with SAVE10 coupon', async () => {
      // ตรวจสอบการใช้คูปอง SAVE10 สำหรับส่วนลด 10%
      // เพิ่มสินค้าในรถเข็น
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

      // สร้างคำสั่งซื้อด้วยคูปอง
      const response = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          couponCode: 'SAVE10'
        })
      });

      expect(response.status).toBe(201);
      const json = await response.json();

      expect(json.success).toBe(true);
      expect(json.order.couponCode).toBe('SAVE10');
      expect(json.order.discount).toBeGreaterThan(0);

      // ตรวจสอบว่า discount = subtotal * 0.1
      const expectedDiscount = json.order.subtotal * 0.1;
      expect(json.order.discount).toBe(expectedDiscount);
      expect(json.order.total).toBe(json.order.subtotal - json.order.discount);
    });

    it('should return 401 without token', async () => {
      // ตรวจสอบ 401 เมื่อไม่มี token
      const response = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });

      expect(response.status).toBe(401);
    });

    it('should return 400 with empty cart', async () => {
      // ตรวจสอบ 400 เมื่อรถเข็นว่าง
      // ก่อนสร้างคำสั่งซื้อ ต้องแน่ใจว่ารถเข็นว่าง
      // ดึงรถเข็นและลบสินค้าทั้งหมด
      let cartResponse = await fetch(`${API_BASE}/cart`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      let cartData = await cartResponse.json();

      for (const item of cartData.cart.items) {
        await fetch(`${API_BASE}/cart/${item.productId}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${authToken}` }
        });
      }

      // สร้างคำสั่งซื้อจากรถเข็นว่าง
      const response = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({})
      });

      expect(response.status).toBe(400);
      const json = await response.json();
      expect(json.success).toBe(false);
      expect(json.message).toContain('empty');
    });
  });

  describe('GET /api/orders', () => {
    it('should return all orders for current user', async () => {
      // ตรวจสอบการดึงคำสั่งซื้อทั้งหมดของผู้ใช้
      // เพิ่มสินค้าและสร้างคำสั่งซื้อก่อน
      await fetch(`${API_BASE}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          productId: 1,
          quantity: 1
        })
      });

      await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({})
      });

      // ดึงคำสั่งซื้อทั้งหมด
      const response = await fetch(`${API_BASE}/orders`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      });

      expect(response.status).toBe(200);
      const json = await response.json();

      expect(json.success).toBe(true);
      expect(Array.isArray(json.orders)).toBe(true);
      expect(json.total).toBeDefined();

      // ตรวจสอบว่าแต่ละคำสั่งซื้อมีข้อมูลที่ถูกต้อง
      json.orders.forEach(order => {
        expect(order).toHaveProperty('id');
        expect(order).toHaveProperty('items');
        expect(order).toHaveProperty('subtotal');
        expect(order).toHaveProperty('discount');
        expect(order).toHaveProperty('total');
        expect(order).toHaveProperty('status');
        expect(order).toHaveProperty('createdAt');
      });
    });

    it('should return 401 without token', async () => {
      // ตรวจสอบ 401 เมื่อไม่มี token
      const response = await fetch(`${API_BASE}/orders`);

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/orders/:id', () => {
    it('should return specific order by id', async () => {
      // ตรวจสอบการดึงคำสั่งซื้อเฉพาะ
      // เพิ่มสินค้าและสร้างคำสั่งซื้อก่อน
      await fetch(`${API_BASE}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          productId: 2,
          quantity: 3
        })
      });

      const createResponse = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({})
      });

      const createData = await createResponse.json();
      const testOrderId = createData.order.id;

      // ดึงคำสั่งซื้อเฉพาะ
      const response = await fetch(`${API_BASE}/orders/${testOrderId}`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      });

      expect(response.status).toBe(200);
      const json = await response.json();

      expect(json.success).toBe(true);
      expect(json.order).toBeDefined();
      expect(json.order.id).toBe(testOrderId);
      expect(json.order.items).toBeDefined();
      expect(json.order.subtotal).toBeDefined();
      expect(json.order.total).toBeDefined();
    });

    it('should return 401 without token', async () => {
      // ตรวจสอบ 401 เมื่อไม่มี token
      const response = await fetch(`${API_BASE}/orders/1`);

      expect(response.status).toBe(401);
    });

    it('should return 404 for non-existent order', async () => {
      // ตรวจสอบ 404 เมื่อคำสั่งซื้อไม่พบ
      const response = await fetch(`${API_BASE}/orders/999999`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      });

      expect(response.status).toBe(404);
      const json = await response.json();
      expect(json.success).toBe(false);
      expect(json.message).toContain('not found');
    });

    it('should return 403 when trying to access another user order', async () => {
      // ตรวจสอบ 403 เมื่อพยายามเข้าถึงคำสั่งซื้อของผู้ใช้อื่น
      // สมัครผู้ใช้ใหม่
      const newUserResponse = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Another User',
          email: 'another-user@example.com',
          password: 'password123'
        })
      });

      const newUserData = await newUserResponse.json();
      const anotherUserToken = newUserData.token;

      // เพิ่มสินค้าและสร้างคำสั่งซื้อสำหรับผู้ใช้แรก
      await fetch(`${API_BASE}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          productId: 1,
          quantity: 1
        })
      });

      const orderResponse = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({})
      });

      const orderData = await orderResponse.json();
      const firstUserOrderId = orderData.order.id;

      // พยายามเข้าถึงคำสั่งซื้อนี้ด้วยผู้ใช้ที่สองควรได้ 403
      const accessResponse = await fetch(`${API_BASE}/orders/${firstUserOrderId}`, {
        headers: { 'Authorization': `Bearer ${anotherUserToken}` }
      });

      expect(accessResponse.status).toBe(403);
      const json = await accessResponse.json();
      expect(json.success).toBe(false);
      expect(json.message).toContain('Not authorized');
    });
  });
});
