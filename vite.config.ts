import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const m = id.match(/\/src\/data\/guides\/([a-z0-9]+)\.ts$/);
          if (m && m[1] !== 'index') {
            return `guide-${m[1]}`;
          }
        },
      },
    },
  },
});
