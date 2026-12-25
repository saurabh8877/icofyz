import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// While developing, open the iCoFyz.ai page at /ai, same as on the live server
const aiPage = {
  name: 'icofyz-ai-page',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (/^\/ai\/?(\?|$)/.test(req.url)) req.url = '/ai.html';
      next();
    });
  },
};

export default defineConfig({
  plugins: [react(), aiPage],
  build: { rollupOptions: { input: { main: 'index.html', ai: 'ai.html' } } },
  server: { proxy: { '/api': 'http://localhost:4000', '/uploads': 'http://localhost:4000' } },
});
