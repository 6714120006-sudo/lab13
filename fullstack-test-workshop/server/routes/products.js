// Products routes - list and get individual products

import express from 'express';
import { getProducts, getProductById, searchProducts } from '../data/store.js';
import { isValidProductId } from '../utils/validators.js';
import { paginate } from '../utils/helpers.js';

const router = express.Router();

// GET /api/products - List all products with optional search and pagination
router.get('/', (req, res) => {
  const { search, page, limit } = req.query;

  // Get products based on search query
  let results = search ? searchProducts(search) : getProducts();

  // Apply pagination
  const paginated = paginate(results, page, limit);

  res.status(200).json({
    success: true,
    data: paginated.data,
    pagination: {
      page: paginated.page,
      limit: paginated.limit,
      total: paginated.total,
      pages: paginated.pages
    }
  });
});

// GET /api/products/:id - Get a single product by ID
router.get('/:id', (req, res) => {
  const { id } = req.params;

  // Validate product ID format
  if (!isValidProductId(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid product ID'
    });
  }

  const product = getProductById(id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }

  res.status(200).json({
    success: true,
    data: product
  });
});

export default router;
