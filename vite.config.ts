import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Local dev uses the root path. GitHub Pages builds use the repository path.
export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/taha-mohamed-portfolio/' : '/',
  plugins: [react()],
})
