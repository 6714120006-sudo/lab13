<template>
  <div class="app">
    <!-- Header -->
    <header class="header">
      <div class="header-content">
        <h1>E-Commerce Test Workshop</h1>
        <div class="user-section" v-if="auth.isLoggedIn.value">
          <span data-testid="user-name">{{ auth.user.value?.name }}</span>
          <button @click="handleLogout" data-testid="logout-btn" class="btn-logout">
            Logout
          </button>
        </div>
      </div>
    </header>

    <!-- Toast Notifications -->
    <div v-if="toast.message" :class="['toast', toast.type]" data-testid="toast">
      {{ toast.message }}
    </div>

    <!-- Tab Navigation -->
    <div class="tabs-nav">
      <button
        @click="activeTab = 'products'"
        :class="{ active: activeTab === 'products' }"
        data-testid="tab-products"
        class="tab-button"
      >
        Products
      </button>
      <button
        @click="activeTab = 'cart'"
        :class="{ active: activeTab === 'cart' }"
        data-testid="tab-cart"
        class="tab-button"
      >
        Cart ({{ cart.items.value.length }})
      </button>
      <button
        @click="activeTab = 'orders'"
        :class="{ active: activeTab === 'orders' }"
        data-testid="tab-orders"
        class="tab-button"
      >
        Orders
      </button>
      <button
        @click="activeTab = 'auth'"
        :class="{ active: activeTab === 'auth' }"
        data-testid="tab-auth"
        class="tab-button"
      >
        {{ auth.isLoggedIn.value ? 'Profile' : 'Login/Register' }}
      </button>
    </div>

    <!-- Tab Content -->
    <div class="tabs-content">
      <!-- Products Tab -->
      <section v-show="activeTab === 'products'" class="tab-pane">
        <div class="search-section">
          <input
            v-model="searchInput"
            @keyup.enter="handleSearch"
            type="text"
            placeholder="Search products..."
            data-testid="search-input"
            class="search-input"
          />
          <button @click="handleSearch" class="btn btn-primary">Search</button>
        </div>

        <div v-if="products.loading.value" class="loading">Loading products...</div>

        <div v-else-if="products.products.value.length === 0" class="empty-state">
          No products found
        </div>

        <div v-else class="products-grid">
          <div
            v-for="product in products.products.value"
            :key="product.id"
            :data-testid="`product-${product.id}`"
            class="product-card"
          >
            <div class="product-image">
              <span class="product-emoji">{{ product.emoji || '📦' }}</span>
            </div>
            <div class="product-info">
              <h3>{{ product.name }}</h3>
              <p class="product-description">{{ product.description }}</p>
              <div class="product-footer">
                <span class="price">฿{{ product.price?.toLocaleString() }}</span>
                <button
                  @click="handleAddToCart(product.id)"
                  :data-testid="`add-to-cart-${product.id}`"
                  class="btn btn-primary btn-sm"
                  :disabled="products.loading.value"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Cart Tab -->
      <section v-show="activeTab === 'cart'" class="tab-pane">
        <div v-if="cart.items.value.length === 0" class="empty-state">
          Your cart is empty
        </div>

        <div v-else>
          <div class="cart-items">
            <div
              v-for="item in cart.items.value"
              :key="item.productId || item.id"
              :data-testid="`cart-item-${item.productId || item.id}`"
              class="cart-item"
            >
              <div class="item-details">
                <h4>{{ item.name }}</h4>
                <p>฿{{ item.price?.toLocaleString() }} each</p>
              </div>
              <div class="item-quantity">
                <button
                  @click="handleUpdateQuantity(item.productId || item.id, item.quantity - 1)"
                  class="btn btn-sm"
                  :disabled="item.quantity <= 1"
                >
                  -
                </button>
                <span class="quantity-display">{{ item.quantity }}</span>
                <button
                  @click="handleUpdateQuantity(item.productId || item.id, item.quantity + 1)"
                  class="btn btn-sm"
                >
                  +
                </button>
              </div>
              <div class="item-total">
                <span>฿{{ (item.price * item.quantity)?.toLocaleString() }}</span>
              </div>
              <button
                @click="handleRemoveFromCart(item.productId || item.id)"
                class="btn btn-danger btn-sm"
              >
                Remove
              </button>
            </div>
          </div>

          <div class="cart-summary">
            <div class="coupon-section">
              <input
                v-model="couponCode"
                type="text"
                placeholder="Enter coupon code (SAVE10 or SAVE20)"
                data-testid="coupon-input"
                class="coupon-input"
              />
            </div>

            <div class="total-section">
              <div class="total-line">
                <span>Subtotal:</span>
                <span data-testid="cart-total">฿{{ cart.total.value }}</span>
              </div>
            </div>

            <button
              @click="handleCheckout"
              :disabled="cart.loading.value || cart.items.value.length === 0"
              data-testid="checkout-btn"
              class="btn btn-primary btn-large"
            >
              {{ cart.loading.value ? 'Processing...' : 'Checkout' }}
            </button>
          </div>
        </div>
      </section>

      <!-- Orders Tab -->
      <section v-show="activeTab === 'orders'" class="tab-pane">
        <div v-if="!auth.isLoggedIn.value" class="empty-state">
          Please log in to view your orders
        </div>

        <div v-else-if="ordersLoading" class="loading">Loading orders...</div>

        <div v-else-if="ordersList.length === 0" class="empty-state">
          No orders yet
        </div>

        <div v-else class="orders-list">
          <div
            v-for="order in ordersList"
            :key="order.id"
            :data-testid="`order-${order.id}`"
            class="order-card"
          >
            <div class="order-header">
              <h4>Order #{{ order.id }}</h4>
              <span class="order-status" :class="order.status">{{ order.status }}</span>
            </div>
            <div class="order-details">
              <p><strong>Date:</strong> {{ formatDate(order.createdAt) }}</p>
              <p><strong>Total:</strong> ฿{{ order.total?.toLocaleString() }}</p>
              <p><strong>Items:</strong> {{ order.items?.length }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Auth Tab -->
      <section v-show="activeTab === 'auth'" class="tab-pane">
        <div v-if="auth.isLoggedIn.value" class="auth-logged-in">
          <div class="profile-info">
            <h2>Welcome, {{ auth.user.value?.name }}!</h2>
            <p>Email: {{ auth.user.value?.email }}</p>
          </div>
        </div>

        <div v-else class="auth-forms">
          <div class="form-container">
            <h2>Login</h2>
            <form @submit.prevent="handleLogin">
              <div class="form-group">
                <label for="login-email">Email:</label>
                <input
                  v-model="loginForm.email"
                  type="email"
                  id="login-email"
                  data-testid="login-email"
                  required
                />
              </div>
              <div class="form-group">
                <label for="login-password">Password:</label>
                <input
                  v-model="loginForm.password"
                  type="password"
                  id="login-password"
                  data-testid="login-password"
                  required
                />
              </div>
              <button type="submit" data-testid="login-btn" class="btn btn-primary btn-block">
                Login
              </button>
              <div v-if="loginError" class="error-message">{{ loginError }}</div>
            </form>
          </div>

          <div class="form-container">
            <h2>Register</h2>
            <form @submit.prevent="handleRegister">
              <div class="form-group">
                <label for="register-name">Name:</label>
                <input
                  v-model="registerForm.name"
                  type="text"
                  id="register-name"
                  data-testid="register-name"
                  required
                />
              </div>
              <div class="form-group">
                <label for="register-email">Email:</label>
                <input
                  v-model="registerForm.email"
                  type="email"
                  id="register-email"
                  data-testid="register-email"
                  required
                />
              </div>
              <div class="form-group">
                <label for="register-password">Password:</label>
                <input
                  v-model="registerForm.password"
                  type="password"
                  id="register-password"
                  data-testid="register-password"
                  required
                />
              </div>
              <button type="submit" data-testid="register-btn" class="btn btn-primary btn-block">
                Register
              </button>
              <div v-if="registerError" class="error-message">{{ registerError }}</div>
            </form>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useAuth } from './composables/useAuth.js'
import { useCart } from './composables/useCart.js'
import { useProducts } from './composables/useProducts.js'
import * as api from './api/index.js'

// Composables
const auth = useAuth()
const cart = useCart()
const products = useProducts()

// Component state
const activeTab = ref('products')
const searchInput = ref('')
const couponCode = ref('')
const loginError = ref('')
const registerError = ref('')

// Form states — use reactive (not ref) so template can bind v-model directly
const loginForm = reactive({ email: '', password: '' })
const registerForm = reactive({ name: '', email: '', password: '' })

// Toast notification
const toast = reactive({ message: '', type: '' })

// Orders state — simple refs
const ordersList = ref([])
const ordersLoading = ref(false)

// Utilities
const showToast = (message, type = 'info') => {
  toast.message = message
  toast.type = type
  setTimeout(() => {
    toast.message = ''
    toast.type = ''
  }, 3000)
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('th-TH')
}

// Event handlers
const handleSearch = async () => {
  try {
    await products.searchProducts(searchInput.value)
  } catch (error) {
    showToast('Failed to search products', 'error')
  }
}

const handleAddToCart = async (productId) => {
  if (!auth.isLoggedIn.value) {
    showToast('Please login first', 'error')
    activeTab.value = 'auth'
    return
  }
  try {
    await cart.addItem(productId, 1)
    showToast('Added to cart!', 'success')
  } catch (error) {
    showToast('Failed to add to cart', 'error')
  }
}

const handleUpdateQuantity = async (productId, newQuantity) => {
  if (newQuantity < 1) return
  try {
    await cart.updateItem(productId, newQuantity)
  } catch (error) {
    showToast('Failed to update cart', 'error')
  }
}

const handleRemoveFromCart = async (productId) => {
  try {
    await cart.removeItem(productId)
    showToast('Removed from cart', 'info')
  } catch (error) {
    showToast('Failed to remove from cart', 'error')
  }
}

const handleCheckout = async () => {
  try {
    await cart.checkout(couponCode.value || null)
    couponCode.value = ''
    showToast('Order placed successfully!', 'success')
    activeTab.value = 'orders'
    await loadOrders()
  } catch (error) {
    showToast('Checkout failed: ' + (error.message || ''), 'error')
  }
}

const handleLogin = async () => {
  try {
    loginError.value = ''
    await auth.login(loginForm.email, loginForm.password)
    showToast(`Welcome back, ${auth.user.value?.name}!`, 'success')
    loginForm.email = ''
    loginForm.password = ''
    activeTab.value = 'products'
    await cart.loadCart()
  } catch (error) {
    loginError.value = error.message || 'Login failed'
  }
}

const handleRegister = async () => {
  try {
    registerError.value = ''
    await auth.register(registerForm.name, registerForm.email, registerForm.password)
    showToast(`Welcome, ${auth.user.value?.name}!`, 'success')
    registerForm.name = ''
    registerForm.email = ''
    registerForm.password = ''
    activeTab.value = 'products'
  } catch (error) {
    registerError.value = error.message || 'Registration failed'
  }
}

const handleLogout = () => {
  auth.logout()
  showToast('Logged out successfully', 'info')
  activeTab.value = 'products'
}

const loadOrders = async () => {
  if (!auth.isLoggedIn.value) return
  ordersLoading.value = true
  try {
    const response = await api.getOrders()
    ordersList.value = response.orders || []
  } catch (error) {
    console.error('Failed to load orders:', error)
  } finally {
    ordersLoading.value = false
  }
}

// Lifecycle
onMounted(async () => {
  try {
    await products.loadProducts()
  } catch (error) {
    console.error('Failed to load products on mount:', error)
  }
  if (auth.isLoggedIn.value) {
    try {
      await cart.loadCart()
      await loadOrders()
    } catch (error) {
      console.error('Failed to load user data:', error)
    }
  }
})
</script>

<style scoped>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.app {
  min-height: 100vh;
  background-color: #f5f5f5;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

/* Header */
.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header h1 {
  font-size: 1.8rem;
  font-weight: 600;
}

.user-section {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.95rem;
}

.btn-logout {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
}

.btn-logout:hover {
  background: rgba(255, 255, 255, 0.3);
}

/* Toast */
.toast {
  position: fixed;
  top: 1rem;
  right: 1rem;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  font-weight: 500;
  z-index: 1000;
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from { transform: translateX(400px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

.toast.success { background-color: #10b981; color: white; }
.toast.error { background-color: #ef4444; color: white; }
.toast.info { background-color: #3b82f6; color: white; }

/* Tabs Navigation */
.tabs-nav {
  background: white;
  border-bottom: 2px solid #e5e7eb;
  display: flex;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.tab-button {
  flex: 1;
  padding: 1rem;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 500;
  color: #6b7280;
  border-bottom: 3px solid transparent;
  transition: all 0.3s;
}

.tab-button:hover { color: #667eea; }
.tab-button.active { color: #667eea; border-bottom-color: #667eea; }

/* Tabs Content */
.tabs-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  min-height: calc(100vh - 200px);
}

.tab-pane {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Search Section */
.search-section {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 2rem;
}

.search-input {
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 0.95rem;
}

.search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

/* Products Grid */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}

.product-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.product-image {
  width: 100%;
  height: 200px;
  background: #f3f4f6;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #9ca3af;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-emoji {
  font-size: 4rem;
}

.product-info {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.product-info h3 {
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  color: #1f2937;
}

.product-description {
  font-size: 0.85rem;
  color: #6b7280;
  margin-bottom: 0.5rem;
  flex: 1;
  line-height: 1.4;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #667eea;
}

/* Buttons */
.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
  font-size: 0.9rem;
}

.btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.btn:disabled { opacity: 0.6; cursor: not-allowed; }
.btn-primary { background-color: #667eea; color: white; }
.btn-primary:hover:not(:disabled) { background-color: #5568d3; }
.btn-danger { background-color: #ef4444; color: white; }
.btn-danger:hover:not(:disabled) { background-color: #dc2626; }
.btn-sm { padding: 0.4rem 0.8rem; font-size: 0.85rem; }
.btn-large { padding: 0.75rem 1.5rem; font-size: 1rem; }
.btn-block { width: 100%; }

/* Cart */
.cart-items {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.cart-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border-bottom: 1px solid #e5e7eb;
  gap: 1rem;
}

.cart-item:last-child { border-bottom: none; }

.item-details { flex: 1; min-width: 150px; }
.item-details h4 { margin-bottom: 0.3rem; color: #1f2937; }
.item-details p { font-size: 0.9rem; color: #6b7280; }

.item-quantity {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  padding: 0 0.25rem;
}

.quantity-display { min-width: 40px; text-align: center; font-weight: 500; }
.item-total { min-width: 80px; text-align: right; font-weight: 600; color: #667eea; }

/* Cart Summary */
.cart-summary {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.coupon-section { margin-bottom: 1.5rem; }

.coupon-input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 0.95rem;
}

.coupon-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.total-section {
  margin-bottom: 1.5rem;
  padding: 1rem 0;
  border-top: 1px solid #e5e7eb;
  border-bottom: 1px solid #e5e7eb;
}

.total-line {
  display: flex;
  justify-content: space-between;
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
}

/* Orders */
.orders-list { display: grid; gap: 1rem; }

.order-card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e5e7eb;
}

.order-header h4 { color: #1f2937; font-size: 1.1rem; }

.order-status {
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
}

.order-status.pending { background-color: #fef3c7; color: #92400e; }
.order-status.completed { background-color: #d1fae5; color: #065f46; }
.order-status.shipped { background-color: #dbeafe; color: #0c2d6b; }

.order-details p { margin: 0.5rem 0; color: #6b7280; }

/* Auth Forms */
.auth-forms {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  max-width: 800px;
}

.form-container {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.form-container h2 { margin-bottom: 1.5rem; color: #1f2937; font-size: 1.5rem; }

.form-group { margin-bottom: 1.5rem; }
.form-group label { display: block; margin-bottom: 0.5rem; color: #374151; font-weight: 500; }

.form-group input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 0.95rem;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.error-message { color: #ef4444; font-size: 0.85rem; margin-top: 0.5rem; }

.auth-logged-in {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  max-width: 400px;
}

.profile-info h2 { margin-bottom: 1rem; color: #1f2937; }
.profile-info p { color: #6b7280; margin: 0.5rem 0; }

/* Empty State */
.empty-state {
  text-align: center;
  padding: 3rem 1rem;
  color: #6b7280;
  font-size: 1.1rem;
}

.loading {
  text-align: center;
  padding: 2rem 1rem;
  color: #6b7280;
  font-size: 1rem;
}

/* Responsive */
@media (max-width: 768px) {
  .header-content { flex-direction: column; gap: 1rem; text-align: center; }
  .header h1 { font-size: 1.4rem; }
  .tabs-nav { flex-wrap: wrap; }
  .tab-button { flex: 1 1 50%; padding: 0.75rem 0.5rem; font-size: 0.85rem; }
  .products-grid { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; }
  .search-section { flex-direction: column; }
  .auth-forms { grid-template-columns: 1fr; }
  .cart-item { flex-wrap: wrap; padding: 1rem 0.5rem; }
  .item-quantity { order: -1; }
}
</style>
