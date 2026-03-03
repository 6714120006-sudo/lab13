// Integration tests for Authentication API
// ทดสอบ API การยืนยันตัวตน

import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import app from '../../server/index.js';

let server;
const API_BASE = 'http://localhost:3457/api';

describe('Authentication API - Integration Tests', () => {
  beforeAll(async () => {
    // เริ่มเซิร์ฟเวอร์บนพอร์ต 3457
    // Start server on port 3457
    return new Promise((resolve, reject) => {
      server = app.listen(3457, () => {
        console.log('Test server started on port 3457');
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

  describe('POST /api/auth/register', () => {
    it('should register new user and return token', async () => {
      // ตรวจสอบการสมัครสมาชิกใหม่
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123'
      };

      const response = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });

      expect(response.status).toBe(201);
      const json = await response.json();

      expect(json.success).toBe(true);
      expect(json.token).toBeDefined();
      expect(typeof json.token).toBe('string');
      expect(json.user).toBeDefined();
      expect(json.user.id).toBeDefined();
      expect(json.user.email).toBe('john@example.com');
      expect(json.user.name).toBe('John Doe');
    });

    it('should return 409 when registering duplicate email', async () => {
      // สมัครสมาชิกที่มีอีเมลซ้ำ
      const userData = {
        name: 'Jane Doe',
        email: 'duplicate@example.com',
        password: 'password123'
      };

      // สมัครครั้งแรก
      await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });

      // สมัครครั้งที่สองด้วยอีเมลเดียวกัน
      const response = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });

      expect(response.status).toBe(409);
      const json = await response.json();
      expect(json.success).toBe(false);
      expect(json.message).toContain('already registered');
    });

    it('should return 400 for invalid email format', async () => {
      // ตรวจสอบการป้อนอีเมลที่ไม่ถูกต้อง
      const userData = {
        name: 'Test User',
        email: 'invalid-email',
        password: 'password123'
      };

      const response = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });

      expect(response.status).toBe(400);
      const json = await response.json();
      expect(json.success).toBe(false);
      expect(json.message).toContain('Invalid email');
    });

    it('should return 400 for password less than 6 characters', async () => {
      // ตรวจสอบรหัสผ่านสั้นเกินไป
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'short'
      };

      const response = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });

      expect(response.status).toBe(400);
      const json = await response.json();
      expect(json.success).toBe(false);
      expect(json.message).toContain('at least 6 characters');
    });
  });

  describe('POST /api/auth/login', () => {
    it('should login user with valid credentials and return token', async () => {
      // ตรวจสอบการเข้าสู่ระบบ
      const email = 'login-test@example.com';
      const password = 'password123';

      // สมัครก่อน
      await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Login Test User',
          email,
          password
        })
      });

      // เข้าสู่ระบบ
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      expect(response.status).toBe(200);
      const json = await response.json();

      expect(json.success).toBe(true);
      expect(json.token).toBeDefined();
      expect(typeof json.token).toBe('string');
      expect(json.user).toBeDefined();
      expect(json.user.email).toBe(email);
    });

    it('should return 401 with invalid email', async () => {
      // ตรวจสอบเข้าสู่ระบบด้วยอีเมลไม่ถูกต้อง
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'nonexistent@example.com',
          password: 'password123'
        })
      });

      expect(response.status).toBe(401);
      const json = await response.json();
      expect(json.success).toBe(false);
      expect(json.message).toContain('Invalid email or password');
    });

    it('should return 401 with wrong password', async () => {
      // ตรวจสอบเข้าสู่ระบบด้วยรหัสผ่านไม่ถูกต้อง
      const email = 'wrong-password-test@example.com';
      const password = 'correctpassword';

      // สมัครก่อน
      await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Wrong Password Test',
          email,
          password
        })
      });

      // เข้าสู่ระบบด้วยรหัสผ่านผิด
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password: 'wrongpassword'
        })
      });

      expect(response.status).toBe(401);
      const json = await response.json();
      expect(json.success).toBe(false);
    });
  });

  describe('GET /api/auth/me', () => {
    it('should return current user with valid token', async () => {
      // ตรวจสอบการดึงข้อมูลผู้ใช้ปัจจุบัน
      const email = 'current-user@example.com';
      const password = 'password123';

      // สมัครสมาชิก
      const registerResponse = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Current User',
          email,
          password
        })
      });

      const registerData = await registerResponse.json();
      const token = registerData.token;

      // ดึงข้อมูล /me
      const response = await fetch(`${API_BASE}/auth/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      expect(response.status).toBe(200);
      const json = await response.json();

      expect(json.success).toBe(true);
      expect(json.user).toBeDefined();
      expect(json.user.id).toBeDefined();
      expect(json.user.email).toBe(email);
      expect(json.user.name).toBe('Current User');
      expect(json.user.createdAt).toBeDefined();
    });

    it('should return 401 without token', async () => {
      // ตรวจสอบ 401 เมื่อไม่มี token
      const response = await fetch(`${API_BASE}/auth/me`);

      expect(response.status).toBe(401);
      const json = await response.json();
      expect(json.success).toBe(false);
    });

    it('should return 401 with invalid token', async () => {
      // ตรวจสอบ 401 เมื่อ token ไม่ถูกต้อง
      const response = await fetch(`${API_BASE}/auth/me`, {
        headers: { 'Authorization': 'Bearer invalid.token.here' }
      });

      expect(response.status).toBe(401);
      const json = await response.json();
      expect(json.success).toBe(false);
    });
  });
});
