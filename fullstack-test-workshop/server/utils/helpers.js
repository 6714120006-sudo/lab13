// Helper functions for auth, tokens, discounts, etc.

import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';

const JWT_SECRET = 'test-workshop-secret-key';

// Generate order ID in format ORD-XXXXX
export function generateOrderId() {
  const randomNum = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
  return `ORD-${randomNum}`;
}

// Calculate discount based on coupon code
export function calculateDiscount(total, couponCode) {
  if (!couponCode) return 0;

  const discounts = {
    'SAVE10': 0.10,
    'SAVE20': 0.20
  };

  const discountRate = discounts[couponCode.toUpperCase()];
  if (!discountRate) return 0;

  return Math.round(total * discountRate);
}

// Generate JWT token for user
export function generateToken(userId) {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '24h' });
}

// Verify JWT token and return decoded data
export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

// Hash password with bcryptjs
export async function hashPassword(password) {
  const salt = await bcryptjs.genSalt(10);
  return bcryptjs.hash(password, salt);
}

// Compare password with hash
export async function comparePassword(password, hash) {
  return bcryptjs.compare(password, hash);
}

// Paginate array and return subset
export function paginate(array, page = 1, limit = 10) {
  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit)));

  const start = (pageNum - 1) * limitNum;
  const end = start + limitNum;
  const data = array.slice(start, end);

  return {
    data,
    page: pageNum,
    limit: limitNum,
    total: array.length,
    pages: Math.ceil(array.length / limitNum)
  };
}
