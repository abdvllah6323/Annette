import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Relative base so the build works on GitHub Pages and as a static preview.
// `vite build` makes palette A into docs/; `vite build --mode cream` makes palette B into docs/cream/.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: './',
  build: { outDir: mode === 'cream' ? 'docs/cream' : 'docs', emptyOutDir: true, assetsInlineLimit: 0 }
}))
