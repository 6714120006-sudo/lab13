import { ref } from 'vue'
import * as api from '../api/index.js'

const products = ref([])
const loading = ref(false)
const searchQuery = ref('')

export function useProducts() {
  const loadProducts = async () => {
    loading.value = true
    try {
      const response = await api.fetchProducts()
      // Server returns { success, data: [...], pagination }
      products.value = response.data || []
      return response
    } catch (error) {
      console.error('Failed to load products:', error)
      products.value = []
    } finally {
      loading.value = false
    }
  }

  const searchProducts = async (query) => {
    searchQuery.value = query
    loading.value = true
    try {
      const response = await api.fetchProducts(query)
      products.value = response.data || []
      return response
    } catch (error) {
      console.error('Failed to search products:', error)
      products.value = []
    } finally {
      loading.value = false
    }
  }

  return {
    products,
    loading,
    searchQuery,
    loadProducts,
    searchProducts
  }
}
