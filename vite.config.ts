import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  build: {
    // GSAP + Motion + React дают ~180 КБ gzip — это ожидаемо для анимационного сайта
    chunkSizeWarningLimit: 700,
  },
});
