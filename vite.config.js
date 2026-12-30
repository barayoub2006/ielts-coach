import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/ielts-coach/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
