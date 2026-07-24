import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Timestamp-based build cache buster v12 (Citizen Public Complaint Portal + Police FIR Verification Vault)
const buildTimestamp = Date.now();

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        entryFileNames: `assets/[name]-v12-${buildTimestamp}.js`,
        chunkFileNames: `assets/[name]-v12-${buildTimestamp}.js`,
        assetFileNames: `assets/[name]-v12-${buildTimestamp}.[ext]`
      }
    }
  }
})
