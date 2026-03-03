# Vue 3 E-Commerce Frontend - Test Workshop

## Project Structure

```
/sessions/bold-beautiful-cori/mnt/WEB-TESTING/fullstack-test-workshop/
├── index.html                          # Vite entry point
├── src/
│   ├── main.js                        # Vue app initialization
│   ├── App.vue                        # Main application component (all-in-one)
│   ├── api/
│   │   └── index.js                   # API client with fetch functions
│   └── composables/
│       ├── useAuth.js                 # Authentication composable
│       ├── useCart.js                 # Shopping cart composable
│       └── useProducts.js             # Products management composable
```

## Files Created

### 1. **index.html**
- Vite entry point
- Creates root `#app` div
- Loads `/src/main.js` as ES module

### 2. **src/main.js**
- Imports Vue 3 `createApp`
- Imports `App.vue` component
- Mounts Vue app to `#app` element

### 3. **src/api/index.js**
API client with the following functions:

```javascript
// Products
fetchProducts(search = '')        // Get all products, optionally filtered
fetchProduct(id)                  // Get single product by ID

// Authentication
login(email, password)            // Login user, save token to localStorage
register(name, email, password)   // Register new user, save token

// Cart Management
getCart()                        // Get current cart
addToCart(productId, quantity)   // Add item to cart
updateCartItem(productId, qty)   // Update item quantity
removeFromCart(productId)        // Remove item from cart

// Checkout
checkout(couponCode)             // Complete order with optional coupon

// Orders
getOrders()                      // Get user's order history
```

Features:
- Base URL: `http://localhost:3000/api`
- All requests include auth token from localStorage
- Proper error handling with try-catch
- Returns JSON responses

### 4. **src/composables/useAuth.js**
Reactive authentication state management

```javascript
useAuth() returns {
  user,          // ref - current user object
  token,         // ref - auth token
  isLoggedIn,    // computed - boolean
  login(),       // async function
  register(),    // async function
  logout()       // function
}
```

Features:
- Loads/saves auth state from localStorage
- Token persists across page reloads
- Automatic header injection in API calls

### 5. **src/composables/useCart.js**
Shopping cart state management

```javascript
useCart() returns {
  items,         // ref - array of cart items
  total,         // computed - total price
  loading,       // ref - loading state
  loadCart(),    // async function
  addItem(),     // async function
  updateItem(),  // async function
  removeItem(),  // async function
  checkout()     // async function
}
```

### 6. **src/composables/useProducts.js**
Product browsing state management

```javascript
useProducts() returns {
  products,       // ref - array of products
  loading,        // ref - loading state
  searchQuery,    // ref - current search
  loadProducts(), // async function
  searchProducts()// async function
}
```

### 7. **src/App.vue**
Single-file component with all UI and functionality

#### Tabs:
1. **Products Tab**
   - Search bar with input and button
   - Product grid with cards
   - Add to Cart buttons

2. **Cart Tab**
   - Cart items list with quantity controls
   - Coupon code input
   - Cart total display
   - Checkout button

3. **Orders Tab**
   - Order history list (requires login)
   - Order details (date, total, item count)

4. **Login/Register Tab**
   - Login form (email, password)
   - Register form (name, email, password)
   - Shows profile info when logged in

#### Features:
- Tab navigation
- Toast notifications (success, error, info)
- User name display when logged in
- Logout button
- Responsive grid layout
- Clean, modern styling
- Loading states

## Data-TestID Attributes

### Search & Products
```
data-testid="search-input"           # Search input field
data-testid="product-{id}"           # Product card
data-testid="add-to-cart-{id}"       # Add to cart button
```

### Cart
```
data-testid="cart-item-{productId}"  # Cart item row
data-testid="cart-total"             # Total price display
data-testid="coupon-input"           # Coupon code input
data-testid="checkout-btn"           # Checkout button
```

### Authentication
```
data-testid="login-email"            # Login email input
data-testid="login-password"         # Login password input
data-testid="login-btn"              # Login button
data-testid="register-name"          # Register name input
data-testid="register-email"         # Register email input
data-testid="register-password"      # Register password input
data-testid="register-btn"           # Register button
data-testid="user-name"              # User name display
data-testid="logout-btn"             # Logout button
```

### Tabs
```
data-testid="tab-products"           # Products tab button
data-testid="tab-cart"               # Cart tab button
data-testid="tab-orders"             # Orders tab button
data-testid="tab-auth"               # Auth tab button
```

### Orders
```
data-testid="order-{id}"             # Order card
```

### Notifications
```
data-testid="toast"                  # Toast notification
```

## Testing Capabilities

This frontend is designed to be E2E testable with:
- **Playwright**: All interactive elements have unique test IDs
- **Cypress**: Full component testing support
- **Vitest**: Unit testing for composables
- **Manual Testing**: Clear UI flows for manual QA

### Example Test Selectors

```javascript
// Search for products
await page.fill('[data-testid="search-input"]', 'laptop')
await page.click('[data-testid="tab-products"]')

// Add to cart
await page.click('[data-testid="add-to-cart-123"]')

// Checkout
await page.fill('[data-testid="coupon-input"]', 'SAVE10')
await page.click('[data-testid="checkout-btn"]')

// Login
await page.fill('[data-testid="login-email"]', 'user@test.com')
await page.fill('[data-testid="login-password"]', 'password123')
await page.click('[data-testid="login-btn"]')
```

## Styling

- **Framework**: Vue 3 scoped CSS
- **Design**: Modern, clean interface
- **Colors**: Purple gradient header (#667eea, #764ba2)
- **Responsive**: Mobile-friendly with media queries
- **Typography**: System fonts
- **Layout**: Grid for products, Flexbox for components

## Running the Frontend

1. Install Vue 3:
   ```bash
   npm install vue@latest
   ```

2. Install Vite (dev server):
   ```bash
   npm install -D vite @vitejs/plugin-vue
   ```

3. Create vite.config.js (if not exists):
   ```javascript
   import { defineConfig } from 'vite'
   import vue from '@vitejs/plugin-vue'
   export default defineConfig({
     plugins: [vue()]
   })
   ```

4. Run dev server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

## API Expectations

The frontend expects a backend API at `http://localhost:3000/api` with:

### Authentication
- `POST /api/auth/login` - Returns `{ token, user }`
- `POST /api/auth/register` - Returns `{ token, user }`

### Products
- `GET /api/products` - Returns `{ products: [...] }` or array
- `GET /api/products/:id` - Returns product object
- `GET /api/products?search=query` - Returns filtered products

### Cart
- `GET /api/cart` - Returns `{ items: [...] }`
- `POST /api/cart/items` - Add item, returns `{ items: [...] }`
- `PUT /api/cart/items/:productId` - Update quantity
- `DELETE /api/cart/items/:productId` - Remove item

### Checkout & Orders
- `POST /api/checkout` - Returns `{ orderId, ... }`
- `GET /api/orders` - Returns `{ orders: [...] }` or array

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2020+ support required (Vue 3 native)
- localStorage API required for auth tokens
- Fetch API required for HTTP requests

