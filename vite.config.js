import { defineConfig } from 'vite';

// Relative base so the build works on GitHub Pages at /<repo>/ (or any sub-path).
export default defineConfig({
  base: './',
  build: { target: 'es2022' },
});
