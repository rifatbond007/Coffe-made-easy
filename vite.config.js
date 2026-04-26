import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: ['6724bfd90aa0c2cdd2c5bb04_1bdf57f5.vscode.poridhi.io'],
  },
})
