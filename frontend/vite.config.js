import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Every request to /api/* is forwarded to the Spring Boot server on :8080
// (the /api prefix is removed). This avoids CORS problems because several
// controllers do not declare @CrossOrigin.
const proxy = {
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, ''),
    // Browsers add an Origin header to POST/PUT/DELETE. Spring Boot sees it as a
    // cross-origin request and answers 403 "Invalid CORS request", so remove it.
    configure: (proxy) => {
      proxy.on('proxyReq', (proxyReq) => proxyReq.removeHeader('origin'));
    },
  },
};

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy },
  preview: { port: 4173, proxy },
});
