import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: no GitHub Pages o site fica em /quadra-ja/, e não na raiz do endereço
export default defineConfig({
  plugins: [react()],
  base: '/quadra-ja/',
})
