import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/aime-ws': {
        target: 'https://aime-ws.neri.moe',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/aime-ws/, ''),
      },
    },
  },
})
