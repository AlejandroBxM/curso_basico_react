import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,    // Esto permite que Docker exponga el servicio
    port: 5174,    // El puerto que mapeaste en tu docker-compose
    watch: {
      usePolling: true, // Esto hace que detecte cambios en Windows
    },
  },
})
