import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages at https://patelbhavika46.github.io (root domain, no subdirectory)
export default defineConfig({
  plugins: [react()],
  base: '/',
})
