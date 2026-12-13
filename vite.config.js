import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Relative base so the build works on GitHub Pages and as a static preview.
export default defineConfig({ plugins: [react()], base: './', build: { outDir: 'docs', emptyOutDir: true, assetsInlineLimit: 0 } })
