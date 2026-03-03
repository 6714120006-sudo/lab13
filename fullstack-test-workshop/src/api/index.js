// API client — uses relative URLs so it works in both dev (Vite proxy) and production (same origin)
const API_BASE = '/api'

const getHeaders = () => {
  const token = localStorage.getItem('authToken')
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  }
}

export async function fetchProducts(search = '') {
  const params = search ? `?search=${encodeURIComponent(search)}` : ''
  const response = await fetch(`${API_BASE}/products${params}`, {
    headers: getHeaders()
  })
  if (!response.ok) throw new Error('Failed to fetch products')
  const json = await response.json()
  // Server returns { success, data: [...], pagination }
  return json
}

export async function fetchProduct(id) {
  const response = await fetch(`${API_BASE}/products/${id}`, {
    headers: getHeaders()
  })
  if (!response.ok) throw new Error('Failed to fetch product')
  const json = await response.json()
  return json
}

export async function login(email, password) {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err.message || 'Login failed')
  }
  const data = await response.json()
  if (data.token) {
    localStorage.setItem('authToken', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
  }
  return data
}

export async function register(name, email, password) {
  const response = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  })
  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err.message || 'Registration failed')
  }
  const data = await response.json()
  if (data.token) {
    localStorage.setItem('authToken', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
  }
  return data
}

export async function getCart() {
  const response = await fetch(`${API_BASE}/cart`, {
    headers: getHeaders()
  })
  if (!response.ok) throw new Error('Failed to fetch cart')
  const json = await response.json()
  // Server returns { success, cart: { items, itemCount, total } }
  return json
}

// POST /api/cart (not /api/cart/items)
export async function addToCart(productId, quantity) {
  const response = await fetch(`${API_BASE}/cart`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ productId, quantity })
  })
  if (!response.ok) throw new Error('Failed to add to cart')
  const json = await response.json()
  return json
}

// PUT /api/cart/:productId
export async function updateCartItem(productId, quantity) {
  const response = await fetch(`${API_BASE}/cart/${productId}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify({ quantity })
  })
  if (!response.ok) throw new Error('Failed to update cart item')
  const json = await response.json()
  return json
}

// DELETE /api/cart/:productId
export async function removeFromCart(productId) {
  const response = await fetch(`${API_BASE}/cart/${productId}`, {
    method: 'DELETE',
    headers: getHeaders()
  })
  if (!response.ok) throw new Error('Failed to remove from cart')
  const json = await response.json()
  return json
}

// POST /api/orders (not /api/checkout)
export async function checkout(couponCode = null) {
  const body = {}
  if (couponCode) body.couponCode = couponCode
  const response = await fetch(`${API_BASE}/orders`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(body)
  })
  if (!response.ok) throw new Error('Checkout failed')
  const json = await response.json()
  return json
}

export async function getOrders() {
  const response = await fetch(`${API_BASE}/orders`, {
    headers: getHeaders()
  })
  if (!response.ok) throw new Error('Failed to fetch orders')
  const json = await response.json()
  return json
}
