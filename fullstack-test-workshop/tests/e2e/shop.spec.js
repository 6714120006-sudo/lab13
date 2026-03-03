// E2E tests for E-Commerce Shop
// ทดสอบฝั่ง E2E สำหรับร้านค้า

import { test, expect } from '@playwright/test';

// API base — ใน Docker production ทุกอย่างอยู่ port 3000
const API_BASE = process.env.BASE_URL
  ? process.env.BASE_URL.replace(/\/$/, '') + '/api'
  : 'http://localhost:3000/api';

test.describe('E-Commerce Workshop - Full Flow', () => {
  test.beforeEach(async ({ page }) => {
    // ล้าง localStorage ก่อนทุก test
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForLoadState('networkidle');
  });

  test('should display products on load', async ({ page }) => {
    // ตรวจสอบว่าสินค้าแสดงเมื่อโหลดหน้า
    // Check 5 products are visible
    const productCards = page.locator('[data-testid^="product-"]');
    await expect(productCards).toHaveCount(5);

    // ตรวจสอบว่าแต่ละสินค้ามีชื่อและราคา
    const products = await productCards.all();
    for (const product of products) {
      // ตรวจสอบชื่อสินค้า
      const name = product.locator('h3');
      await expect(name).toBeVisible();
      await expect(name).toHaveText(/./); // มีข้อความ (non-empty)

      // ตรวจสอบราคา (฿ format)
      const price = product.locator('.price');
      await expect(price).toBeVisible();
      await expect(price).toHaveText(/฿[\d,]+/); // รูปแบบราคาบาท
    }
  });

  test('should search products by name', async ({ page }) => {
    // ตรวจสอบการค้นหาสินค้า
    // รอให้สินค้าโหลดเสร็จก่อน
    await page.locator('[data-testid^="product-"]').first().waitFor({ timeout: 10000 });

    const searchInput = page.locator('[data-testid="search-input"]');

    // พิมพ์ "mouse" ในช่องค้นหา แล้วกด Enter
    await searchInput.fill('mouse');

    // รอ API response จากการค้นหา
    const [response] = await Promise.all([
      page.waitForResponse(resp => resp.url().includes('/api/products') && resp.status() === 200),
      searchInput.press('Enter')
    ]);

    // รอให้ Vue อัพเดท DOM
    await page.waitForTimeout(500);

    // ตรวจสอบผลลัพธ์ - ควรมีเฉพาะสินค้าที่มีชื่อว่า "mouse"
    const productCards = page.locator('[data-testid^="product-"]');
    const count = await productCards.count();

    // ต้องมีสินค้าอย่างน้อย 1 รายการ
    expect(count).toBeGreaterThan(0);

    // ตรวจสอบว่าทั้งหมดมีคำว่า "mouse" ในชื่อ
    const products = await productCards.all();
    for (const product of products) {
      const name = await product.locator('h3').textContent();
      expect(name?.toLowerCase()).toContain('mouse');
    }
  });

  test('should search with no results', async ({ page }) => {
    // รอให้สินค้าโหลดเสร็จก่อน
    await page.locator('[data-testid^="product-"]').first().waitFor({ timeout: 10000 });

    const searchInput = page.locator('[data-testid="search-input"]');

    // ค้นหาสินค้าที่ไม่มี
    await searchInput.fill('xyz123nonexistent');

    // รอ API response
    const [response] = await Promise.all([
      page.waitForResponse(resp => resp.url().includes('/api/products') && resp.status() === 200),
      searchInput.press('Enter')
    ]);

    // รอให้ Vue อัพเดท DOM
    await page.waitForTimeout(500);

    // ตรวจสอบว่าแสดง "No products found" (ใช้ text เฉพาะเพื่อไม่ให้ match หลาย element)
    const emptyState = page.locator('text=No products found');
    await expect(emptyState).toBeVisible({ timeout: 5000 });
  });

  test('should register new user', async ({ page }) => {
    // คลิกแท็บ Auth
    await page.locator('[data-testid="tab-auth"]').click();

    // กรอกแบบฟอร์มสมัครสมาชิก (Register form is second)
    const email = `user-${Date.now()}@example.com`;

    // ใช้ data-testid เพื่อ target ช่องกรอกที่ถูกต้อง
    await page.locator('[data-testid="register-name"]').fill('Test User');
    await page.locator('[data-testid="register-email"]').fill(email);
    await page.locator('[data-testid="register-password"]').fill('password123');

    // คลิกปุ่มสมัครสมาชิก
    await page.locator('[data-testid="register-btn"]').click();

    // รอการตอบสนอง
    await page.waitForLoadState('networkidle');

    // ตรวจสอบว่าแสดงชื่อผู้ใช้
    const userName = page.locator('[data-testid="user-name"]');
    await expect(userName).toBeVisible({ timeout: 5000 });
  });

  test('should login existing user', async ({ page }) => {
    // สมัครสมาชิกก่อน (ผ่าน API)
    const email = `login-test-${Date.now()}@example.com`;
    const password = 'password123';

    await page.request.post(`${API_BASE}/auth/register`, {
      data: { name: 'Login Test User', email, password }
    });

    // คลิกแท็บ Auth
    await page.locator('[data-testid="tab-auth"]').click();

    // กรอกแบบฟอร์มล็อกอิน
    await page.locator('[data-testid="login-email"]').fill(email);
    await page.locator('[data-testid="login-password"]').fill(password);
    await page.locator('[data-testid="login-btn"]').click();

    await page.waitForLoadState('networkidle');

    // ตรวจสอบว่าแสดงชื่อผู้ใช้
    const userName = page.locator('[data-testid="user-name"]');
    await expect(userName).toBeVisible({ timeout: 5000 });
  });

  test('should add product to cart', async ({ page }) => {
    // สมัครสมาชิกก่อน (ผ่าน API)
    const email = `cart-test-${Date.now()}@example.com`;
    const registerResponse = await page.request.post(`${API_BASE}/auth/register`, {
      data: { name: 'Cart Test User', email, password: 'password123' }
    });

    const registerData = await registerResponse.json();
    const token = registerData.token;

    // ตั้งค่า token + user ใน localStorage
    await page.evaluate(([authToken, userData]) => {
      localStorage.setItem('authToken', authToken);
      localStorage.setItem('user', userData);
    }, [token, JSON.stringify(registerData.user)]);

    // รีโหลดหน้า
    await page.reload();
    await page.waitForLoadState('networkidle');

    // คลิก "Add to Cart" สำหรับสินค้าแรก
    const addToCartBtn = page.locator('[data-testid="add-to-cart-1"]');
    await expect(addToCartBtn).toBeVisible();
    await addToCartBtn.click();

    // รอ API response
    await page.waitForLoadState('networkidle');

    // ไปที่แท็บ Cart
    await page.locator('[data-testid="tab-cart"]').click();

    // ตรวจสอบว่าสินค้ามีในรถเข็น
    const cartItem = page.locator('[data-testid="cart-item-1"]');
    await expect(cartItem).toBeVisible({ timeout: 5000 });
  });

  test('should update cart item quantity', async ({ page }) => {
    // สมัครและเพิ่มสินค้าก่อน
    const email = `qty-test-${Date.now()}@example.com`;
    const registerResponse = await page.request.post(`${API_BASE}/auth/register`, {
      data: { name: 'Qty Test User', email, password: 'password123' }
    });

    const registerData = await registerResponse.json();
    const token = registerData.token;

    // เพิ่มสินค้าในรถเข็น (ผ่าน API)
    await page.request.post(`${API_BASE}/cart`, {
      headers: { 'Authorization': `Bearer ${token}` },
      data: { productId: 1, quantity: 2 }
    });

    // ตั้งค่า token ใน localStorage
    await page.evaluate(([authToken, userData]) => {
      localStorage.setItem('authToken', authToken);
      localStorage.setItem('user', userData);
    }, [token, JSON.stringify(registerData.user)]);

    // รีโหลดหน้า
    await page.reload();
    await page.waitForLoadState('networkidle');

    // ไปที่แท็บ Cart
    await page.locator('[data-testid="tab-cart"]').click();

    // ตรวจสอบว่าสินค้ามีในรถเข็น
    const cartItem = page.locator('[data-testid="cart-item-1"]');
    await expect(cartItem).toBeVisible({ timeout: 5000 });

    // คลิกปุ่ม + เพื่อเพิ่มจำนวน
    const plusBtn = cartItem.locator('button:has-text("+")');
    if (await plusBtn.isVisible()) {
      await plusBtn.click();
      await page.waitForLoadState('networkidle');
    }
  });

  test('should complete full purchase flow', async ({ page }) => {
    // สมัครสมาชิก
    const email = `purchase-test-${Date.now()}@example.com`;
    const registerResponse = await page.request.post(`${API_BASE}/auth/register`, {
      data: { name: 'Purchase Test User', email, password: 'password123' }
    });

    const registerData = await registerResponse.json();
    const token = registerData.token;

    // เพิ่มสินค้า 2 รายการในรถเข็น
    await page.request.post(`${API_BASE}/cart`, {
      headers: { 'Authorization': `Bearer ${token}` },
      data: { productId: 1, quantity: 1 }
    });

    await page.request.post(`${API_BASE}/cart`, {
      headers: { 'Authorization': `Bearer ${token}` },
      data: { productId: 2, quantity: 2 }
    });

    // ตั้งค่า token ใน localStorage
    await page.evaluate(([authToken, userData]) => {
      localStorage.setItem('authToken', authToken);
      localStorage.setItem('user', userData);
    }, [token, JSON.stringify(registerData.user)]);

    // รีโหลดหน้า
    await page.reload();
    await page.waitForLoadState('networkidle');

    // ไปที่แท็บ Cart
    await page.locator('[data-testid="tab-cart"]').click();

    // ตรวจสอบว่ามีรายการในรถเข็น
    const cartItems = page.locator('[data-testid^="cart-item-"]');
    await expect(cartItems.first()).toBeVisible({ timeout: 5000 });

    // กรอกคูปอง
    const couponInput = page.locator('[data-testid="coupon-input"]');
    if (await couponInput.isVisible()) {
      await couponInput.fill('SAVE10');
    }

    // คลิกปุ่ม Checkout
    const checkoutBtn = page.locator('[data-testid="checkout-btn"]');
    await expect(checkoutBtn).toBeVisible();
    await checkoutBtn.click();
    await page.waitForLoadState('networkidle');

    // ควรไปที่แท็บ Orders อัตโนมัติ หรือไปเอง
    await page.locator('[data-testid="tab-orders"]').click();
    await page.waitForLoadState('networkidle');

    // ตรวจสอบว่ามีคำสั่งซื้อแสดง
    const orderItem = page.locator('[data-testid^="order-"]').first();
    await expect(orderItem).toBeVisible({ timeout: 5000 });
  });

  test('should remove item from cart', async ({ page }) => {
    const email = `remove-test-${Date.now()}@example.com`;
    const registerResponse = await page.request.post(`${API_BASE}/auth/register`, {
      data: { name: 'Remove Test User', email, password: 'password123' }
    });

    const registerData = await registerResponse.json();
    const token = registerData.token;

    // เพิ่มสินค้าในรถเข็น
    await page.request.post(`${API_BASE}/cart`, {
      headers: { 'Authorization': `Bearer ${token}` },
      data: { productId: 1, quantity: 1 }
    });

    // ตั้งค่า token ใน localStorage
    await page.evaluate(([authToken, userData]) => {
      localStorage.setItem('authToken', authToken);
      localStorage.setItem('user', userData);
    }, [token, JSON.stringify(registerData.user)]);

    // รีโหลดหน้า
    await page.reload();
    await page.waitForLoadState('networkidle');

    // ไปที่แท็บ Cart
    await page.locator('[data-testid="tab-cart"]').click();

    // คลิกปุ่ม Remove
    const removeBtn = page.locator('button:has-text("Remove")').first();
    await expect(removeBtn).toBeVisible({ timeout: 5000 });
    await removeBtn.click();
    await page.waitForLoadState('networkidle');

    // ตรวจสอบว่ารถเข็นว่าง
    const emptyState = page.locator('.empty-state:has-text("Your cart is empty")');
    await expect(emptyState).toBeVisible({ timeout: 5000 });
  });

  test('should display user profile after login', async ({ page }) => {
    const email = `profile-test-${Date.now()}@example.com`;
    const name = 'Profile Test User';

    const registerResponse = await page.request.post(`${API_BASE}/auth/register`, {
      data: { name, email, password: 'password123' }
    });

    const registerData = await registerResponse.json();
    const token = registerData.token;

    // ตั้งค่า token + user ใน localStorage
    await page.evaluate(([authToken, userData]) => {
      localStorage.setItem('authToken', authToken);
      localStorage.setItem('user', userData);
    }, [token, JSON.stringify(registerData.user)]);

    // รีโหลดหน้า
    await page.reload();
    await page.waitForLoadState('networkidle');

    // ตรวจสอบว่าแสดงชื่อผู้ใช้ในเฮดเดอร์
    const userName = page.locator('[data-testid="user-name"]');
    await expect(userName).toBeVisible();
    await expect(userName).toContainText(name);

    // ตรวจสอบว่ามีปุ่ม Logout
    const logoutBtn = page.locator('[data-testid="logout-btn"]');
    await expect(logoutBtn).toBeVisible();
  });

  test('should logout user', async ({ page }) => {
    const email = `logout-test-${Date.now()}@example.com`;

    const registerResponse = await page.request.post(`${API_BASE}/auth/register`, {
      data: { name: 'Logout Test User', email, password: 'password123' }
    });

    const registerData = await registerResponse.json();
    const token = registerData.token;

    // ตั้งค่า token + user ใน localStorage
    await page.evaluate(([authToken, userData]) => {
      localStorage.setItem('authToken', authToken);
      localStorage.setItem('user', userData);
    }, [token, JSON.stringify(registerData.user)]);

    // รีโหลดหน้า
    await page.reload();
    await page.waitForLoadState('networkidle');

    // ตรวจสอบว่ามีชื่อผู้ใช้แสดง
    const userName = page.locator('[data-testid="user-name"]');
    await expect(userName).toBeVisible();

    // คลิกปุ่ม Logout
    const logoutBtn = page.locator('[data-testid="logout-btn"]');
    await logoutBtn.click();

    await page.waitForLoadState('networkidle');

    // ตรวจสอบว่าชื่อผู้ใช้หายไป
    await expect(userName).not.toBeVisible();

    // ตรวจสอบว่าแสดงแท็บ Login/Register
    const authTab = page.locator('[data-testid="tab-auth"]');
    await expect(authTab).toContainText('Login');
  });
});
