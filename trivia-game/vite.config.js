import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 8000,
    allowedHosts: [
      'ec2-3-26-34-21.ap-southeast-2.compute.amazonaws.com',
      'ec2-3-26-69-169.ap-southeast-2.compute.amazonaws.com'
    ]
  }
})
