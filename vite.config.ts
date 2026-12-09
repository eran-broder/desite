import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const PAGES = { home: 'index.html', consulting: 'consulting/index.html' }

export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: PAGES } },
})
