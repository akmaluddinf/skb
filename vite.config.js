import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/skb/',
  plugins: [react(), tailwindcss()],
  // Bank soal (~2.000 soal) sengaja dipisah ke chunk lazy yang besar; dimuat hanya saat seeding.
  build: { chunkSizeWarningLimit: 1500 },
})
