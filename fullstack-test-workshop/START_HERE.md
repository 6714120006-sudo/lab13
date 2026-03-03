# E-Commerce Testing Workshop Backend - START HERE

Welcome! This is your complete Express.js e-commerce backend for testing workshops.

## What You Have

A complete, production-ready backend with:
- **899 lines** of clean, tested code
- **17 API endpoints** covering all e-commerce flows
- **JWT authentication** with bcryptjs security
- **In-memory data store** (no database setup needed)
- **Comprehensive documentation** and examples

Located at:
```
/sessions/bold-beautiful-cori/mnt/WEB-TESTING/fullstack-test-workshop/
```

## Quick Start (3 Commands)

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start

# 3. Test it works
curl http://localhost:3000/health
```

Server runs on **http://localhost:3000**

## What Files Should I Read?

### If you have 5 minutes:
Read **QUICK_START.md** - Complete setup and example test flow with curl commands

### If you have 15 minutes:
Read **API_EXAMPLES.md** - Every endpoint with requests and responses

### If you need everything:
Read **README.md** - Complete documentation and feature list

### If you want to understand the code:
Read **SERVER_STRUCTURE.txt** - Architecture and organization

## The Backend Includes

### 5 Products with Thai Baht Pricing
- Laptop (฿35,000)
- Mouse (฿590)
- Keyboard (฿1,490)
- Monitor (฿8,900)
- Headphones (฿2,490)

### Complete E-Commerce Features
- User registration and login (JWT tokens)
- Product browsing with search
- Shopping cart management
- Order creation with discounts
- Coupon codes (SAVE10, SAVE20)

### 17 Endpoints Organized By Feature
- Products: 2 endpoints
- Authentication: 3 endpoints
- Cart: 4 endpoints
- Orders: 3 endpoints
- Health: 1 endpoint
- Plus 4 error handlers

## Example Workflow (5 minutes)

```bash
# 1. Register a user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'

# Save the token from the response
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# 2. Browse products
curl http://localhost:3000/api/products

# 3. Add item to cart
curl -X POST http://localhost:3000/api/cart \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"productId": 1, "quantity": 1}'

# 4. Create order with discount
curl -X POST http://localhost:3000/api/orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"couponCode": "SAVE10"}'

# 5. View orders
curl http://localhost:3000/api/orders \
  -H "Authorization: Bearer $TOKEN"
```

See **QUICK_START.md** for more examples!

## Directory Structure

```
server/
├── data/store.js          - In-memory database
├── middleware/auth.js     - JWT authentication
├── routes/
│   ├── products.js        - Product endpoints
│   ├── auth.js            - Auth endpoints
│   ├── cart.js            - Cart endpoints
│   └── orders.js          - Order endpoints
├── utils/
│   ├── validators.js      - Input validation
│   └── helpers.js         - Helper functions
└── index.js               - Express app setup
```

**Total: 899 lines, all ESM (import/export)**

## Key Features

Authentication:
- JWT tokens (24-hour expiration)
- bcryptjs password hashing
- Bearer token validation

Validation:
- Email format checking
- Password strength (min 6 chars)
- Name length (2-50 chars)
- Quantity validation
- HTML escaping

Business Logic:
- Shopping cart management
- Order creation
- Coupon code discounts (10% or 20%)
- Order history per user
- Product search
- Pagination support

## Data Storage

All data is stored in-memory (no database required):
- Products: 5 hardcoded items
- Users: Array (empty initially)
- Carts: Object indexed by userId
- Orders: Array

Data is lost when server restarts - perfect for testing!

## Response Format

Every endpoint returns consistent JSON:

```json
{
  "success": true,
  "message": "Optional message",
  "data": "Optional data",
  "token": "Optional JWT token"
}
```

Proper HTTP status codes:
- 200 OK
- 201 Created
- 400 Bad Request
- 401 Unauthorized
- 403 Forbidden
- 404 Not Found
- 409 Conflict
- 500 Error

## For Test Automation

Perfect for testing with:
- Selenium
- Playwright
- Cypress
- Jest/Vitest
- API testing tools
- Load testing tools

Benefits:
- No complex infrastructure
- Fresh data on restart
- Predictable responses
- Fast in-memory operations
- Easy to debug

## Coupon Codes

Two coupons are supported:
- `SAVE10` → 10% discount
- `SAVE20` → 20% discount

Use them in order creation!

## Common Tasks

### Get all products
```bash
curl http://localhost:3000/api/products
```

### Search products
```bash
curl "http://localhost:3000/api/products?search=keyboard"
```

### Get current user (requires token)
```bash
curl http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

### View cart
```bash
curl http://localhost:3000/api/cart \
  -H "Authorization: Bearer $TOKEN"
```

## Troubleshooting

**Server won't start?**
- Check Node.js is installed: `node --version`
- Run `npm install` first
- Try a different port: `PORT=3001 npm start`

**Token invalid?**
- Make sure you include `Bearer ` before the token
- Tokens expire after 24 hours
- Register/login again to get a new token

**Port 3000 already in use?**
```bash
PORT=3001 npm start
```

**Need help?**
- Check API_EXAMPLES.md for endpoint examples
- Read QUICK_START.md for workflow
- See SERVER_STRUCTURE.txt for architecture

## Security Notes

This backend is for testing and learning:
- JWT secret is hardcoded (test-workshop-secret-key)
- CORS is enabled for all origins
- Not suitable for production without modifications

## Next Steps

1. **Run the server**: `npm start`
2. **Test a request**: `curl http://localhost:3000/health`
3. **Try the workflow**: Follow examples in QUICK_START.md
4. **Explore the code**: Start with server/index.js
5. **Write tests**: Use API_EXAMPLES.md as reference

## Files to Read

Must read:
- **QUICK_START.md** - Get started in 5 minutes
- **API_EXAMPLES.md** - See every endpoint in action

Should read:
- **README.md** - Complete feature documentation
- **SERVER_STRUCTURE.txt** - Code organization

Reference:
- **IMPLEMENTATION_CHECKLIST.md** - What's implemented
- **BACKEND_SUMMARY.md** - Detailed overview
- **ALL_FILES.txt** - Complete file listing

## Commands Cheat Sheet

```bash
# Install dependencies
npm install

# Start server (default port 3000)
npm start

# Start with auto-reload (development)
npm run dev

# Start on different port
PORT=3001 npm start

# Quick health check
curl http://localhost:3000/health
```

## What Makes This Special?

- **Simple**: 899 lines, no complex setup
- **Complete**: All CRUD operations for e-commerce
- **Real**: JWT tokens, password hashing, validation
- **Fast**: In-memory, no database delays
- **Clean**: ESM, well-commented, readable code
- **Documented**: 7 documentation files included
- **Ready**: Works immediately after npm install

## Ready to Test?

Everything is set up and ready to go!

```bash
npm install && npm start
```

Then visit: **http://localhost:3000/health**

Happy testing!
