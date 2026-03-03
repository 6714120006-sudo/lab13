// Pure validation functions for user input

// Validate email format
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate password (minimum 6 characters)
export function isValidPassword(password) {
  return typeof password === 'string' && password.length >= 6;
}

// Validate name (2-50 characters)
export function isValidName(name) {
  return typeof name === 'string' && name.length >= 2 && name.length <= 50;
}

// Validate quantity (positive integer only, no decimals or non-numeric)
export function isValidQuantity(quantity) {
  if (typeof quantity === 'string') {
    // Must be purely numeric (no decimals, no trailing chars)
    if (!/^\d+$/.test(quantity)) return false;
  }
  const q = Number(quantity);
  return Number.isInteger(q) && q > 0;
}

// Validate product ID (positive integer)
export function isValidProductId(id) {
  const productId = parseInt(id);
  return !isNaN(productId) && productId > 0;
}

// Calculate total from cart items
export function calculateTotal(items) {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Format currency as ฿X,XXX
export function formatCurrency(amount) {
  const rounded = Math.round(amount);
  return '฿' + rounded.toLocaleString('th-TH');
}

// Sanitize input (trim and escape HTML)
export function sanitizeInput(str) {
  if (typeof str !== 'string') return str;

  return str
    .trim()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}
