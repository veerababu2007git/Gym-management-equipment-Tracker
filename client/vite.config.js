import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Trigger restart

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
