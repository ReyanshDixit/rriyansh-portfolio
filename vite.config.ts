import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';

const spaRoutes = ['terms-of-service', 'privacy-policy', 'terms', 'privacy'];

function spaRoutePages(): Plugin {
  return {
    name: 'spa-route-pages',
    apply: 'build',
    closeBundle() {
      const index = readFileSync('dist/index.html', 'utf8');
      for (const route of spaRoutes) {
        mkdirSync(`dist/${route}`, { recursive: true });
        writeFileSync(`dist/${route}/index.html`, index);
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), spaRoutePages()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
