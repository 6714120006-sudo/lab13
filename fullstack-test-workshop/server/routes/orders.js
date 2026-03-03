// Orders routes - create and get orders

import express from 'express';
import {
  calculateTotal,
  isValidProductId
} from '../utils/validators.js';
import {
  calculateDiscount,
  generateOrderId
} from '../utils/helpers.js';
import {
  getCart,
  clearCart,
  createOrder,
  getOrdersByUser,
  getOrderById
} from '../data/store.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// POST /api/orders - Create a new order from cart
router.post('/', authenticate, (req, res) => {
  const { couponCode } = req.body;

  // Get user's cart
  const cart = getCart(req.userId);

  // Check if cart is empty
  if (!cart.items || cart.items.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Cart is empty'
    });
  }

  // Calculate subtotal
  const subtotal = calculateTotal(cart.items);

  // Calculate discount if coupon provided
  const discount = couponCode ? calculateDiscount(subtotal, couponCode) : 0;

  // Calculate final total
  const total = subtotal - discount;

  // Create order
  const order = createOrder(req.userId, {
    items: [...cart.items],
    subtotal,
    discount,
    total,
    couponCode: couponCode || null
  });

  // Clear the cart after order
  clearCart(req.userId);

  res.status(201).json({
    success: true,
    message: 'Order created successfully',
    order: {
      id: order.id,
      items: order.items,
      subtotal: order.subtotal,
      discount: order.discount,
      total: order.total,
      couponCode: order.couponCode,
      status: order.status,
      createdAt: order.createdAt
    }
  });
});

// GET /api/orders - Get all orders for current user
router.get('/', authenticate, (req, res) => {
  const orders = getOrdersByUser(req.userId);

  res.status(200).json({
    success: true,
    orders: orders.map(order => ({
      id: order.id,
      items: order.items,
      subtotal: order.subtotal,
      discount: order.discount,
      total: order.total,
      couponCode: order.couponCode,
      status: order.status,
      createdAt: order.createdAt
    })),
    total: orders.length
  });
});

// GET /api/orders/:id - Get specific order by ID
router.get('/:id', authenticate, (req, res) => {
  const { id } = req.params;

  // Validate ID format
  if (!id || isNaN(parseInt(id))) {
    return res.status(400).json({
      success: false,
      message: 'Invalid order ID'
    });
  }

  const order = getOrderById(id);

  // Check if order exists
  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    });
  }

  // Check if order belongs to current user
  if (order.userId !== req.userId) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to view this order'
    });
  }

  res.status(200).json({
    success: true,
    order: {
      id: order.id,
      items: order.items,
      subtotal: order.subtotal,
      discount: order.discount,
      total: order.total,
      couponCode: order.couponCode,
      status: order.status,
      createdAt: order.createdAt
    }
  });
});

export default router;
