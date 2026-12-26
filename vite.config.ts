import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative Pfade, damit der Build auch in einem Unterordner läuft (z. B. GitHub Pages).
export default defineConfig({ base: './', plugins: [react()], build: { chunkSizeWarningLimit: 900 } })
