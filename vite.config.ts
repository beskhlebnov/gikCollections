import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages публикует проект в подпапке /gikCollections/
export default defineConfig({
  base: '/gikCollections/',
  plugins: [react()],
})
