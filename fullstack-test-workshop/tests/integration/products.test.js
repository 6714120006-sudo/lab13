// Integration tests for Products API
// ทดสอบ API สินค้า

import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import app from '../../server/index.js';

let server;
const API_BASE = 'http://localhost:3456/api';

describe('Products API - Integration Tests', () => {
  beforeAll(async () => {
    // เริ่มเซิร์ฟเวอร์บนพอร์ต 3456
    // Start server on port 3456
    return new Promise((resolve, reject) => {
      server = app.listen(3456, () => {
        console.log('Test server started on port 3456');
        resolve();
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

  describe('GET /api/products', () => {
    it('should return array of 5 products', async () => {
      // ตรวจสอบว่า API ส่งคืนสินค้า 5 รายการ
      const response = await fetch(`${API_BASE}/products`);
      expect(response.status).toBe(200);

      const json = await response.json();
      expect(json.success).toBe(true);
      expect(Array.isArray(json.data)).toBe(true);
      expect(json.data.length).toBe(5);
    });

    it('should have proper fields (id, name, price, stock)', async () => {
      // ตรวจสอบว่าสินค้าแต่ละรายการมีฟิลด์ที่จำเป็น
      const response = await fetch(`${API_BASE}/products`);
      const json = await response.json();

      json.data.forEach(product => {
        expect(product).toHaveProperty('id');
        expect(product).toHaveProperty('name');
        expect(product).toHaveProperty('price');
        expect(product).toHaveProperty('stock');

        expect(typeof product.id).toBe('number');
        expect(typeof product.name).toBe('string');
        expect(typeof product.price).toBe('number');
        expect(typeof product.stock).toBe('number');
      });
    });

    it('should support search query parameter', async () => {
      // ตรวจสอบการค้นหาสินค้า
      const response = await fetch(`${API_BASE}/products?search=mouse`);
      expect(response.status).toBe(200);

      const json = await response.json();
      expect(json.success).toBe(true);
      expect(Array.isArray(json.data)).toBe(true);

      // ทุกสินค้าที่ส่งมาควรมี "mouse" ในชื่อ (case-insensitive)
      json.data.forEach(product => {
        expect(product.name.toLowerCase()).toContain('mouse');
      });
    });

    it('should return empty array when search has no results', async () => {
      // ค้นหาสินค้าที่ไม่มีจริง
      const response = await fetch(`${API_BASE}/products?search=xyz123nonexistent`);
      expect(response.status).toBe(200);

      const json = await response.json();
      expect(json.success).toBe(true);
      expect(json.data.length).toBe(0);
    });

    it('should include pagination data', async () => {
      // ตรวจสอบว่า response มีข้อมูล pagination
      const response = await fetch(`${API_BASE}/products`);
      const json = await response.json();

      expect(json.pagination).toBeDefined();
      expect(json.pagination).toHaveProperty('page');
      expect(json.pagination).toHaveProperty('limit');
      expect(json.pagination).toHaveProperty('total');
      expect(json.pagination).toHaveProperty('pages');
    });
  });

  describe('GET /api/products/:id', () => {
    it('should return single product by id', async () => {
      // ตรวจสอบการดึงสินค้าเดี่ยวตาม id
      const response = await fetch(`${API_BASE}/products/1`);
      expect(response.status).toBe(200);

      const json = await response.json();
      expect(json.success).toBe(true);
      expect(json.data).toBeDefined();
      expect(json.data.id).toBe(1);
      expect(json.data.name).toBeDefined();
      expect(json.data.price).toBeDefined();
    });

    it('should return 404 for non-existent product id', async () => {
      // ตรวจสอบ 404 เมื่อสินค้าไม่พบ
      const response = await fetch(`${API_BASE}/products/999`);
      expect(response.status).toBe(404);

      const json = await response.json();
      expect(json.success).toBe(false);
      expect(json.message).toContain('not found');
    });

    it('should have all required product fields', async () => {
      // ตรวจสอบว่าสินค้าเดี่ยวมีฟิลด์ทั้งหมด
      const response = await fetch(`${API_BASE}/products/1`);
      const json = await response.json();
      const product = json.data;

      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('name');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('stock');
      expect(product).toHaveProperty('description');
      expect(product).toHaveProperty('category');
    });
  });
});
