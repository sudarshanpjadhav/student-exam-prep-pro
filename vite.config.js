```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@services': path.resolve(__dirname, './src/services'),
      '@assets': path.resolve(__dirname, './src/assets'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // Your backend server
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      // Example proxy for Groq API (replace with your actual API endpoint if needed)
      '/groq': {
        target: 'https://api.groq.com', // Groq API endpoint
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/groq/, ''),
        configure: (proxy, options) => {
          // Add API key to the request headers.  IMPORTANT:  Do NOT commit your API key to the repository.
          proxy.on('proxyReq', (proxyReq, req) => {
            proxyReq.setHeader('Authorization', `Bearer ${process.env.GROQ_API_KEY}`); // User needs to set GROQ_API_KEY in .env
          });
        }
      },
      // Add more proxies as needed for other APIs (OpenAI, Gemini, etc.)
    },
  },
  define: {
    'process.env': process.env, // Make environment variables available to the client-side code
  },
});
```