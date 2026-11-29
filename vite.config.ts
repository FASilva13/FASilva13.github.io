import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: process.env.PAGES_BASE || '/',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      input: {
        english: fileURLToPath(new URL('./index.html', import.meta.url)),
        portuguese: fileURLToPath(new URL('./pt-br/index.html', import.meta.url)),
      },
    },
  },
})
