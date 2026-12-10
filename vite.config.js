import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    // Local dev: forward the PHP mail endpoint to `npm run dev:php` (php -S localhost:8000)
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
})