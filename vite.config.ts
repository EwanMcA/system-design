import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset URLs, so the build works under /<repo>/ on GitHub Pages
  // and would keep working on a custom domain or after a repo rename.
  base: './',
  plugins: [react()],
})
