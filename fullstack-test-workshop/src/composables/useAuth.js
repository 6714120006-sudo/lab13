import { ref, computed } from 'vue'
import * as api from '../api/index.js'

const user = ref(null)
const token = ref(null)

// Load auth state from localStorage on init
const savedUser = localStorage.getItem('user')
const savedToken = localStorage.getItem('authToken')
if (savedUser) user.value = JSON.parse(savedUser)
if (savedToken) token.value = savedToken

export function useAuth() {
  const isLoggedIn = computed(() => !!token.value)

  const login = async (email, password) => {
    try {
      const response = await api.login(email, password)
      user.value = response.user
      token.value = response.token
      return response
    } catch (error) {
      throw error
    }
  }

  const register = async (name, email, password) => {
    try {
      const response = await api.register(name, email, password)
      user.value = response.user
      token.value = response.token
      return response
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
  }

  return {
    user,
    token,
    isLoggedIn,
    login,
    register,
    logout
  }
}
