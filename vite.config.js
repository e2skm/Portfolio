import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the built site work on a GitHub project page
// (https://e2skm.github.io/Portfolio/), on a custom domain, or in any folder.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 700 },
})
