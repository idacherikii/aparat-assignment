import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'https://www.aparat.com',
    supportFile: 'cypress/support/index.ts'
  },
  env: {
    SEARCH_TERM: 'زرافه'
  }
})

