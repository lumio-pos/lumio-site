import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import { prerender } from './scripts/prerender.ts'

export default defineConfig({
  plugins: [
    /*
     * The router plugin must run before the React plugin. One script for all pages: a page that is open keeps
     * working when the connection drops. With a script per page, the router reloads the page when one does not
     * arrive, and that loses a page which is already readable.
     */
    tanstackRouter({ target: 'react', autoCodeSplitting: false }),
    react(),
    prerender(),
  ],
  // The packages in the script ask for their license to come along. Those of the font and the icons are in public/licenses.
  build: { license: { fileName: 'licenses/packages.md' } },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
