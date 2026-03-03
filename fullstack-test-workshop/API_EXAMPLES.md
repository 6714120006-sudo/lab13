# API Usage Examples

This document shows example requests and responses for all API endpoints.

## Base URL
```
http://localhost:3000/api
```

## Products Endpoints

### List All Products
```bash
GET /api/products
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Laptop",
      "price": 35000,
      "description": "Powerful laptop for development"
    },
    {
      "id": 2,
      "name": "Mouse",
      "price": 590,
      "description": "Ergonomic wireless mouse"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "pages": 1
  }
}
```

### Search Products
```bash
GET /api/products?search=keyboard
```

### Paginated Products
```bash
GET /api/products?page=1&limit=2
```

### Get Single Product
```bash
GET /api/products/1
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Laptop",
    "price": 35000,
    "description": "Powerful laptop for development"
  }
}
```

**Response (404):**
```json
{
  "success": false,
  "message": "Product not found"
}
```

## Authentication Endpoints

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepass123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Response (400):**
```json
{
  "success": false,
  "message": "Name must be 2-50 characters"
}
```

**Response (409):**
```json
{
  "success": false,
  "message": "Email already registered"
}
```

### Login User
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepass123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### Get Current User
```bash
GET /api/auth/me
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Response (401):**
```json
{
  "success": false,
  "message": "Missing or invalid Authorization header"
}
```

## Cart Endpoints

All cart endpoints require authentication.

### Get Cart
```bash
GET /api/cart
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "cart": {
    "items": [
      {
        "productId": 1,
        "name": "Laptop",
        "price": 35000,
        "quantity": 1,
        "subtotal": 35000
      },
      {
        "productId": 2,
        "name": "Mouse",
        "price": 590,
        "quantity": 2,
        "subtotal": 1180
      }
    ],
    "itemCount": 2,
    "total": 36180
  }
}
```

### Add to Cart
```bash
POST /api/cart
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": 1,
  "quantity": 1
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Item added to cart",
  "cart": {
    "items": [...],
    "itemCount": 1
  }
}
```

### Update Cart Item
```bash
PUT /api/cart/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "quantity": 2
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Cart updated",
  "cart": {
    "items": [...],
    "itemCount": 1
  }
}
```

### Remove from Cart
```bash
DELETE /api/cart/1
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Item removed from cart",
  "cart": {
    "items": [],
    "itemCount": 0
  }
}
```

## Orders Endpoints

All orders endpoints require authentication.

### Create Order
```bash
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "couponCode": "SAVE10"
}
```

Note: `couponCode` is optional. Cart must not be empty.

**Response (201):**
```json
{
  "success": true,
  "message": "Order created successfully",
  "order": {
    "id": 1,
    "items": [
      {
        "productId": 1,
        "name": "Laptop",
        "price": 35000,
        "quantity": 1
      }
    ],
    "subtotal": 35000,
    "discount": 3500,
    "total": 31500,
    "couponCode": "SAVE10",
    "status": "pending",
    "createdAt": "2024-01-15T10:35:00.000Z"
  }
}
```

**Response (400):**
```json
{
  "success": false,
  "message": "Cart is empty"
}
```

### Get All Orders
```bash
GET /api/orders
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "orders": [
    {
      "id": 1,
      "items": [...],
      "subtotal": 35000,
      "discount": 3500,
      "total": 31500,
      "couponCode": "SAVE10",
      "status": "pending",
      "createdAt": "2024-01-15T10:35:00.000Z"
    }
  ],
  "total": 1
}
```

### Get Single Order
```bash
GET /api/orders/1
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "order": {
    "id": 1,
    "items": [...],
    "subtotal": 35000,
    "discount": 3500,
    "total": 31500,
    "couponCode": "SAVE10",
    "status": "pending",
    "createdAt": "2024-01-15T10:35:00.000Z"
  }
}
```

**Response (403):**
```json
{
  "success": false,
  "message": "Not authorized to view this order"
}
```

## Health Check

```bash
GET /api/health
```

**Response (200):**
```json
{
  "success": true,
  "message": "Server is running"
}
```

## Testing Workflow

Here's a complete example flow for testing:

```bash
# 1. Register a user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'

# Save the token from response
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# 2. Get products
curl http://localhost:3000/api/products

# 3. Add to cart
curl -X POST http://localhost:3000/api/cart \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": 1,
    "quantity": 1
  }'

# 4. View cart
curl http://localhost:3000/api/cart \
  -H "Authorization: Bearer $TOKEN"

# 5. Create order with discount
curl -X POST http://localhost:3000/api/orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "couponCode": "SAVE10"
  }'

# 6. View orders
curl http://localhost:3000/api/orders \
  -H "Authorization: Bearer $TOKEN"
```

## Error Handling

All endpoints follow consistent error response format:

```json
{
  "success": false,
  "message": "Description of what went wrong"
}
```

Common HTTP status codes:
- `200` - OK
- `201` - Created
- `400` - Bad request (validation error)
- `401` - Unauthorized (auth required)
- `403` - Forbidden (access denied)
- `404` - Not found
- `409` - Conflict (e.g., email already registered)
- `500` - Server error
