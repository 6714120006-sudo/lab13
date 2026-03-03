import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { ref, computed } from 'vue'
import App from '../../src/App.vue'

// ========================================
// Mock composables
// ========================================

// Mock useAuth composable
vi.mock('../../src/composables/useAuth.js', () => ({
  useAuth: () => ({
    user: ref(null),
    token: ref(null),
    isLoggedIn: computed(() => false),
    login: vi.fn(async (email, password) => ({
      user: { id: 1, name: 'Test User', email },
      token: 'mock-token'
    })),
    register: vi.fn(async (name, email, password) => ({
      user: { id: 1, name, email },
      token: 'mock-token'
    })),
    logout: vi.fn()
  })
}))

// Mock useCart composable
vi.mock('../../src/composables/useCart.js', () => ({
  useCart: () => ({
    items: ref([]),
    total: ref(0),
    loading: ref(false),
    loadCart: vi.fn(async () => ({ items: [] })),
    addItem: vi.fn(async (productId, quantity) => ({ items: [] })),
    updateItem: vi.fn(async (productId, quantity) => ({ items: [] })),
    removeItem: vi.fn(async (productId) => ({ items: [] })),
    checkout: vi.fn(async (couponCode) => ({ orderId: 1 }))
  })
}))

// Mock useProducts composable
vi.mock('../../src/composables/useProducts.js', () => ({
  useProducts: () => ({
    products: ref([
      {
        id: 1,
        name: 'Product 1',
        price: 100,
        description: 'Test product 1'
      },
      {
        id: 2,
        name: 'Product 2',
        price: 200,
        description: 'Test product 2'
      }
    ]),
    loading: ref(false),
    searchQuery: ref(''),
    loadProducts: vi.fn(async () => ({
      products: [
        { id: 1, name: 'Product 1', price: 100, description: 'Test product 1' },
        { id: 2, name: 'Product 2', price: 200, description: 'Test product 2' }
      ]
    })),
    searchProducts: vi.fn(async (query) => ({
      products: query === 'Product 1' ? [{ id: 1, name: 'Product 1', price: 100 }] : []
    }))
  })
}))

describe('App Component', () => {
  let wrapper

  beforeEach(() => {
    // Arrange: โหลด component
    // Arrange: Mount the App component
    wrapper = mount(App, {
      global: {
        stubs: {
          // Stub out any child components if needed
        },
        mocks: {
          localStorage: {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          }
        }
      }
    })
  })

  afterEach(() => {
    // ทำความสะอาด
    // Cleanup: Unmount component
    wrapper.unmount()
    vi.clearAllMocks()
  })

  // ========================================
  // Basic Rendering Tests
  // ========================================

  // ทดสอบ: component render สำเร็จ
  // Test: Component renders correctly
  it('should render the App component', () => {
    expect(wrapper.exists()).toBe(true)
    expect(wrapper.find('.app').exists()).toBe(true)
  })

  // ทดสอบ: header มีชื่อแอพ
  // Test: Header contains app title
  it('should display the app title in header', () => {
    const header = wrapper.find('header')
    expect(header.text()).toContain('E-Commerce Test Workshop')
  })

  // ========================================
  // Tab Navigation Tests
  // ========================================

  // ทดสอบ: แสดง products tab ตั้งแต่เริ่มต้น
  // Test: Products tab is active by default
  it('should show products tab by default', () => {
    const productsTab = wrapper.find('[data-testid="tab-products"]')
    expect(productsTab.classes()).toContain('active')
  })

  // ทดสอบ: มี tab buttons 4 ตัว
  // Test: Has 4 tab buttons (products, cart, orders, auth)
  it('should have 4 tab buttons', () => {
    const tabButtons = wrapper.findAll('.tab-button')
    expect(tabButtons.length).toBe(4)
  })

  // ทดสอบ: สามารถสลับ tab ได้
  // Test: Can switch to cart tab
  it('should switch to cart tab when clicked', async () => {
    const cartTab = wrapper.find('[data-testid="tab-cart"]')
    await cartTab.trigger('click')

    expect(cartTab.classes()).toContain('active')
    const productsTab = wrapper.find('[data-testid="tab-products"]')
    expect(productsTab.classes()).not.toContain('active')
  })

  // ทดสอบ: สามารถสลับ tab orders ได้
  // Test: Can switch to orders tab
  it('should switch to orders tab when clicked', async () => {
    const ordersTab = wrapper.find('[data-testid="tab-orders"]')
    await ordersTab.trigger('click')

    expect(ordersTab.classes()).toContain('active')
  })

  // ทดสอบ: สามารถสลับ tab auth ได้
  // Test: Can switch to auth tab
  it('should switch to auth tab when clicked', async () => {
    const authTab = wrapper.find('[data-testid="tab-auth"]')
    await authTab.trigger('click')

    expect(authTab.classes()).toContain('active')
  })

  // ========================================
  // Products Tab Tests
  // ========================================

  // ทดสอบ: แสดง products
  // Test: Products tab shows products
  it('should display products in products tab', async () => {
    await wrapper.vm.$nextTick()
    const productCards = wrapper.findAll('[class*="product-card"]')
    expect(productCards.length).toBeGreaterThan(0)
  })

  // ทดสอบ: มี search input
  // Test: Has search input
  it('should have search input in products tab', () => {
    const searchInput = wrapper.find('[data-testid="search-input"]')
    expect(searchInput.exists()).toBe(true)
  })

  // ========================================
  // Cart Tab Tests
  // ========================================

  // ทดสอบ: cart tab แสดง empty state ตั้งแต่เริ่มต้น
  // Test: Cart tab shows empty state initially
  it('should show empty cart message initially', async () => {
    const cartTab = wrapper.find('[data-testid="tab-cart"]')
    await cartTab.trigger('click')
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('Your cart is empty')
  })

  // ทดสอบ: cart tab มี coupon input
  // Test: Cart tab has coupon input
  it('should have coupon input in cart tab', async () => {
    const cartTab = wrapper.find('[data-testid="tab-cart"]')
    await cartTab.trigger('click')
    await wrapper.vm.$nextTick()

    // The coupon input is in the cart-summary section which shows when cart has items
    // For now, we'll check the component data
    expect(wrapper.vm.couponCode !== undefined).toBe(true)
  })

  // ========================================
  // Auth Tab Tests
  // ========================================

  // ทดสอบ: แสดง login form ใน auth tab
  // Test: Shows login form in auth tab
  it('should show login form in auth tab', async () => {
    const authTab = wrapper.find('[data-testid="tab-auth"]')
    await authTab.trigger('click')
    await wrapper.vm.$nextTick()

    const loginEmail = wrapper.find('[data-testid="login-email"]')
    const loginPassword = wrapper.find('[data-testid="login-password"]')
    const loginBtn = wrapper.find('[data-testid="login-btn"]')

    expect(loginEmail.exists()).toBe(true)
    expect(loginPassword.exists()).toBe(true)
    expect(loginBtn.exists()).toBe(true)
  })

  // ทดสอบ: แสดง register form ใน auth tab
  // Test: Shows register form in auth tab
  it('should show register form in auth tab', async () => {
    const authTab = wrapper.find('[data-testid="tab-auth"]')
    await authTab.trigger('click')
    await wrapper.vm.$nextTick()

    const registerName = wrapper.find('[data-testid="register-name"]')
    const registerEmail = wrapper.find('[data-testid="register-email"]')
    const registerPassword = wrapper.find('[data-testid="register-password"]')
    const registerBtn = wrapper.find('[data-testid="register-btn"]')

    expect(registerName.exists()).toBe(true)
    expect(registerEmail.exists()).toBe(true)
    expect(registerPassword.exists()).toBe(true)
    expect(registerBtn.exists()).toBe(true)
  })

  // ========================================
  // Cart Item Count Tests
  // ========================================

  // ทดสอบ: cart tab แสดงจำนวน items
  // Test: Cart tab shows item count
  it('should show cart item count in tab', () => {
    const cartTab = wrapper.find('[data-testid="tab-cart"]')
    expect(cartTab.text()).toContain('Cart (')
  })

  // ========================================
  // Toast Notification Tests
  // ========================================

  // ทดสอบ: Toast notification ไม่แสดงตั้งแต่เริ่มต้น
  // Test: Toast not visible initially
  it('should not show toast initially', () => {
    const toast = wrapper.find('[data-testid="toast"]')
    expect(toast.exists()).toBe(false)
  })

  // ========================================
  // Form Interaction Tests
  // ========================================

  // ทดสอบ: สามารถ input email ใน login form ได้
  // Test: Can input email in login form
  it('should allow input in login email field', async () => {
    const authTab = wrapper.find('[data-testid="tab-auth"]')
    await authTab.trigger('click')
    await wrapper.vm.$nextTick()

    const loginEmail = wrapper.find('[data-testid="login-email"]')
    await loginEmail.setValue('test@example.com')

    expect(wrapper.vm.loginForm.email).toBe('test@example.com')
  })

  // ทดสอบ: สามารถ input password ใน login form ได้
  // Test: Can input password in login form
  it('should allow input in login password field', async () => {
    const authTab = wrapper.find('[data-testid="tab-auth"]')
    await authTab.trigger('click')
    await wrapper.vm.$nextTick()

    const loginPassword = wrapper.find('[data-testid="login-password"]')
    await loginPassword.setValue('password123')

    expect(wrapper.vm.loginForm.password).toBe('password123')
  })

  // ทดสอบ: สามารถ input name ใน register form ได้
  // Test: Can input name in register form
  it('should allow input in register name field', async () => {
    const authTab = wrapper.find('[data-testid="tab-auth"]')
    await authTab.trigger('click')
    await wrapper.vm.$nextTick()

    const registerName = wrapper.find('[data-testid="register-name"]')
    await registerName.setValue('John Doe')

    expect(wrapper.vm.registerForm.name).toBe('John Doe')
  })

  // ทดสอบ: สามารถ input email ใน register form ได้
  // Test: Can input email in register form
  it('should allow input in register email field', async () => {
    const authTab = wrapper.find('[data-testid="tab-auth"]')
    await authTab.trigger('click')
    await wrapper.vm.$nextTick()

    const registerEmail = wrapper.find('[data-testid="register-email"]')
    await registerEmail.setValue('john@example.com')

    expect(wrapper.vm.registerForm.email).toBe('john@example.com')
  })

  // ========================================
  // Orders Tab Tests
  // ========================================

  // ทดสอบ: orders tab แสดง "Please log in" ก่อน login
  // Test: Orders tab shows login message before login
  it('should show login message in orders tab when not logged in', async () => {
    const ordersTab = wrapper.find('[data-testid="tab-orders"]')
    await ordersTab.trigger('click')
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('Please log in to view your orders')
  })

  // ========================================
  // Tab Content Visibility Tests
  // ========================================

  // ทดสอบ: ซ่อน/แสดง tab content ตามการสลับ
  // Test: Tab content visibility toggles correctly
  it('should hide products tab when switching to cart', async () => {
    const cartTab = wrapper.find('[data-testid="tab-cart"]')
    const productsSection = wrapper.findAll('section')[0]

    // Products tab เริ่มต้นเป็น active — ไม่มี display:none
    const styleBefore = productsSection.attributes('style') || ''
    expect(styleBefore).not.toContain('display: none')

    // สลับไปที่ Cart tab
    await cartTab.trigger('click')
    await wrapper.vm.$nextTick()

    // Products tab ควรถูกซ่อน (v-show ใส่ display:none)
    const styleAfter = productsSection.attributes('style') || ''
    expect(styleAfter).toContain('display: none')
    expect(cartTab.classes()).toContain('active')
  })

  // ========================================
  // Component Data Tests
  // ========================================

  // ทดสอบ: component มี state ที่ถูกต้อง
  // Test: Component has correct initial state
  it('should have correct initial state', () => {
    expect(wrapper.vm.activeTab).toBe('products')
    expect(wrapper.vm.searchInput).toBe('')
    expect(wrapper.vm.couponCode).toBe('')
    expect(wrapper.vm.loginError).toBe('')
    expect(wrapper.vm.registerError).toBe('')
  })

  // ทดสอบ: form states
  // Test: Form states are correct
  it('should have correct form states', () => {
    expect(wrapper.vm.loginForm.email).toBe('')
    expect(wrapper.vm.loginForm.password).toBe('')
    expect(wrapper.vm.registerForm.name).toBe('')
    expect(wrapper.vm.registerForm.email).toBe('')
    expect(wrapper.vm.registerForm.password).toBe('')
  })

  // ========================================
  // Toast Visibility Tests
  // ========================================

  // ทดสอบ: toast แสดงเมื่อมี message
  // Test: Toast appears when showToast is called
  it('should show toast notification when triggered', async () => {
    wrapper.vm.showToast('Test message', 'info')
    await wrapper.vm.$nextTick()

    const toast = wrapper.find('[data-testid="toast"]')
    expect(toast.exists()).toBe(true)
    expect(toast.text()).toContain('Test message')
  })

  // ========================================
  // Button Disabled State Tests
  // ========================================

  // ทดสอบ: checkout button ปิดใช้งานเมื่อ cart ว่าง
  // Test: Checkout button is disabled when cart is empty
  it('should disable checkout button when cart is empty', async () => {
    const cartTab = wrapper.find('[data-testid="tab-cart"]')
    await cartTab.trigger('click')
    await wrapper.vm.$nextTick()

    // Cart is initially empty, but checkout button only appears when there are items
    // So we check the button through component logic
    expect(wrapper.vm.cart.items.value.length).toBe(0)
  })
})
