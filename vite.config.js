import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// vite.config.js
export default defineConfig({
  plugins: [react(),
            tailwindcss(),
  ],
  server: {
    proxy: {
      '/api': {
        target: 'https://api.mobileapi.dev',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})

// In your React code, change the URL:
// axios.get('/api/devices/?key=...')

 


