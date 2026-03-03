// In-memory data store for the workshop
// This simulates a database without requiring one

let products = [
  { id: 1, name: 'Laptop', price: 35000, description: 'Powerful laptop for development', emoji: '💻', stock: 10, category: 'computers' },
  { id: 2, name: 'Mouse', price: 590, description: 'Ergonomic wireless mouse', emoji: '🖱️', stock: 50, category: 'accessories' },
  { id: 3, name: 'Keyboard', price: 1490, description: 'Mechanical keyboard with RGB', emoji: '⌨️', stock: 30, category: 'accessories' },
  { id: 4, name: 'Monitor', price: 8900, description: '4K display monitor', emoji: '🖥️', stock: 15, category: 'computers' },
  { id: 5, name: 'Headphones', price: 2490, description: 'Noise-canceling headphones', emoji: '🎧', stock: 25, category: 'audio' }
];

let users = [];
let carts = {}; // userId -> { items: [...] }
let orders = [];

// Get all products
export function getProducts() {
  return products;
}

// Get product by ID
export function getProductById(id) {
  return products.find(p => p.id === parseInt(id));
}

// Search products by name (case-insensitive)
export function searchProducts(query) {
  if (!query) return products;
  const lowerQuery = query.toLowerCase();
  return products.filter(p => p.name.toLowerCase().includes(lowerQuery));
}

// Create a new user
export function createUser(userData) {
  const user = {
    id: users.length + 1,
    ...userData,
    createdAt: new Date().toISOString()
  };
  users.push(user);
  carts[user.id] = { items: [] };
  return user;
}

// Find user by email
export function findUserByEmail(email) {
  return users.find(u => u.email === email);
}

// Find user by ID
export function findUserById(id) {
  return users.find(u => u.id === parseInt(id));
}

// Get cart for a user
export function getCart(userId) {
  if (!carts[userId]) {
    carts[userId] = { items: [] };
  }
  return carts[userId];
}

// Add item to cart (or increase quantity if already exists)
export function addToCart(userId, productId, quantity) {
  const product = getProductById(productId);
  if (!product) return null;

  if (!carts[userId]) {
    carts[userId] = { items: [] };
  }

  const cart = carts[userId];
  const existingItem = cart.items.find(item => item.productId === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.items.push({
      productId,
      name: product.name,
      price: product.price,
      quantity
    });
  }

  return cart;
}

// Update quantity of item in cart
export function updateCartItem(userId, productId, quantity) {
  const cart = getCart(userId);
  const item = cart.items.find(i => i.productId === productId);

  if (!item) return null;

  if (quantity <= 0) {
    cart.items = cart.items.filter(i => i.productId !== productId);
  } else {
    item.quantity = quantity;
  }

  return cart;
}

// Remove item from cart
export function removeFromCart(userId, productId) {
  const cart = getCart(userId);
  cart.items = cart.items.filter(i => i.productId !== productId);
  return cart;
}

// Clear entire cart
export function clearCart(userId) {
  if (carts[userId]) {
    carts[userId].items = [];
  }
  return getCart(userId);
}

// Create an order from cart
export function createOrder(userId, orderData) {
  const order = {
    id: orders.length + 1,
    userId,
    items: orderData.items,
    subtotal: orderData.subtotal,
    discount: orderData.discount,
    total: orderData.total,
    couponCode: orderData.couponCode || null,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  orders.push(order);
  return order;
}

// Get orders for a user
export function getOrdersByUser(userId) {
  return orders.filter(o => o.userId === userId);
}

// Get specific order
export function getOrderById(id) {
  return orders.find(o => o.id === parseInt(id));
}
