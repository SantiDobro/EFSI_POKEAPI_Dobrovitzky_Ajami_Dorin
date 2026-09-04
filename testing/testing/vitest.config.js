import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Config separada de vitest para no tocar tu vite.config.js original.
// Se ejecuta con: npx vitest --config testing/vitest.config.js run
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./testing/setupTests.js'],
    include: ['./testing/unit/**/*.test.jsx', './testing/integration/**/*.test.jsx'],
  },
})
