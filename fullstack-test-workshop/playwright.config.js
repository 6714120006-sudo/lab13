import { defineConfig } from '@playwright/test'

// ใช้ env variable เพื่อให้ยืดหยุ่น — Docker ใช้ port 3000, dev ใช้ 5173
const baseURL = process.env.BASE_URL || 'http://localhost:5173'
const isDocker = process.env.DOCKER === 'true'

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  retries: 0,
  use: {
    baseURL,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } }
  ],
  // ใน Docker ไม่ต้อง start server (CMD start ให้แล้ว)
  ...(isDocker ? {} : {
    webServer: [
      {
        command: 'node server/index.js',
        port: 3000,
        reuseExistingServer: true
      },
      {
        command: 'npx vite --port 5173',
        port: 5173,
        reuseExistingServer: true
      }
    ]
  })
})
