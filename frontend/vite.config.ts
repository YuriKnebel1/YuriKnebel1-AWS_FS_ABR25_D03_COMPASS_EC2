import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: [
      'localhost',
      '3.144.227.106',
      'ec2-3-144-227-106.us-east-2.compute.amazonaws.com',
      '.compute.amazonaws.com', // Permite qualquer subdomínio da AWS
    ],
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
});
