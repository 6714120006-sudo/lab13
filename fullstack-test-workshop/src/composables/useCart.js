import { ref, computed } from 'vue'
import * as api from '../api/index.js'

const items = ref([])
const loading = ref(false)

export function useCart() {
  const total = computed(() => {
    return items.value.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)
  })

  const loadCart = async () => {
    loading.value = true
    try {
      const response = await api.getCart()
      // Server returns { success, cart: { items, itemCount, total } }
      items.value = response.cart?.items || []
      return response
    } catch (error) {
      console.error('Failed to load cart:', error)
      items.value = []
    } finally {
      loading.value = false
    }
  }

  const addItem = async (productId, quantity = 1) => {
    loading.value = true
    try {
      const response = await api.addToCart(productId, quantity)
      // Server returns { success, cart: { items, itemCount } }
      items.value = response.cart?.items || []
      return response
    } catch (error) {
      console.error('Failed to add item to cart:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  const updateItem = async (productId, quantity) => {
    loading.value = true
    try {
      const response = await api.updateCartItem(productId, quantity)
      items.value = response.cart?.items || []
      return response
    } catch (error) {
      console.error('Failed to update cart item:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  const removeItem = async (productId) => {
    loading.value = true
    try {
      const response = await api.removeFromCart(productId)
      items.value = response.cart?.items || []
      return response
    } catch (error) {
      console.error('Failed to remove item from cart:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  const checkout = async (couponCode = null) => {
    loading.value = true
    try {
      const response = await api.checkout(couponCode)
      items.value = []
      return response
    } catch (error) {
      console.error('Checkout failed:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  return {
    items,
    total,
    loading,
    loadCart,
    addItem,
    updateItem,
    removeItem,
    checkout
  }
}
