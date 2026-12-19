
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  envPrefix: ['VITE_', 'API_'],

  devtools: {
    apply: 'serve',
  },

  plugins: [
    vue(),
    tailwindcss(),
  ],
})
