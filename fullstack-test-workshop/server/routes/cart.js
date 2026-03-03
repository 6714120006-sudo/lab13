// Cart routes - get, add, update, and remove items

import express from 'express';
import {
  isValidQuantity,
  isValidProductId,
  calculateTotal
} from '../utils/validators.js';
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  getProductById
} from '../data/store.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// GET /api/cart - Get current user's cart
router.get('/', authenticate, (req, res) => {
  const cart = getCart(req.userId);

  // Calculate totals for each item
  const items = cart.items.map(item => ({
    ...item,
    subtotal: item.price * item.quantity
  }));

  const total = calculateTotal(items);

  res.status(200).json({
    success: true,
    cart: {
      items,
      itemCount: items.length,
      total
    }
  });
});

// POST /api/cart - Add item to cart
router.post('/', authenticate, (req, res) => {
  const { productId, quantity } = req.body;

  // Validate product ID
  if (!productId || !isValidProductId(productId)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid product ID'
    });
  }

  // Validate quantity
  if (!quantity || !isValidQuantity(quantity)) {
    return res.status(400).json({
      success: false,
      message: 'Quantity must be a positive integer'
    });
  }

  // Check if product exists
  const product = getProductById(productId);
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }

  // Add to cart
  const cart = addToCart(req.userId, productId, parseInt(quantity));

  res.status(200).json({
    success: true,
    message: 'Item added to cart',
    cart: {
      items: cart.items,
      itemCount: cart.items.length
    }
  });
});

// PUT /api/cart/:productId - Update item quantity in cart
router.put('/:productId', authenticate, (req, res) => {
  const { productId } = req.params;
  const { quantity } = req.body;

  // Validate product ID
  if (!isValidProductId(productId)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid product ID'
    });
  }

  // Validate quantity
  if (quantity === undefined || !isValidQuantity(quantity)) {
    return res.status(400).json({
      success: false,
      message: 'Quantity must be a positive integer'
    });
  }

  // Update cart
  const cart = updateCartItem(req.userId, parseInt(productId), parseInt(quantity));

  if (!cart) {
    return res.status(404).json({
      success: false,
      message: 'Item not found in cart'
    });
  }

  res.status(200).json({
    success: true,
    message: 'Cart updated',
    cart: {
      items: cart.items,
      itemCount: cart.items.length
    }
  });
});

// DELETE /api/cart/:productId - Remove item from cart
router.delete('/:productId', authenticate, (req, res) => {
  const { productId } = req.params;

  // Validate product ID
  if (!isValidProductId(productId)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid product ID'
    });
  }

  // Check if item exists in cart
  const cartBefore = getCart(req.userId);
  const itemExists = cartBefore.items.some(i => i.productId === parseInt(productId));

  if (!itemExists) {
    return res.status(404).json({
      success: false,
      message: 'Item not found in cart'
    });
  }

  // Remove from cart
  const cart = removeFromCart(req.userId, parseInt(productId));

  res.status(200).json({
    success: true,
    message: 'Item removed from cart',
    cart: {
      items: cart.items,
      itemCount: cart.items.length
    }
  });
});

export default router;
