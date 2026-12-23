import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import { prerender } from './scripts/prerender.ts'

export default defineConfig({
  plugins: [
    // The router plugin must run before the React plugin.
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
      codeSplittingOptions: {
        // Only the landing page is large. The others stay in the main script, so they open without a connection.
        splitBehavior: ({ routeId }) => (routeId === '/' ? [['component']] : []),
      },
    }),
    react(),
    prerender(),
  ],
  // The packages in the script ask for their license to come along. Those of the font and the icons are in public/licenses.
  build: { license: { fileName: 'licenses/packages.md' } },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
