import { defineConfig } from 'vite';

// Publicado em https://cortes1804.github.io/amanda-os/
// O "base" precisa coincidir com o nome do repositório no GitHub Pages.
export default defineConfig({
  base: '/amanda-os/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
