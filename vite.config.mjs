// Vite in place of Vue CLI (in maintenance mode since 2023). The build goes to dist/, the webDir capacitor.config.json
// names; paths are relative.
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  base: './',
  build: { outDir: 'dist' },
});
