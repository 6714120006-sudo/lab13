import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  test: {
    globals: true,
    environment: 'happy-dom',
    include: ['tests/**/*.test.js'],
    exclude: ['tests/e2e/**', 'tests/performance/**'],
    coverage: {
      provider: 'v8',
      include: ['server/**/*.js', 'src/**/*.{js,vue}']
    }
  }
})
