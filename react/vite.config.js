import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// publicDir: përdor fotot nga folderi img i projektit
export default defineConfig({ plugins: [react()], publicDir: '../img' })
