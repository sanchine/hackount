import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  base: '/hackount/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Hackount',
        short_name: 'h_acc',
        description: 'Учёт доходов и расходов',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '.',
        scope: '.',
        icons: [
          { src: '/logo1.png', sizes: '128x128', type: 'image/png' },
          { src: '/logo2.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ],
})
