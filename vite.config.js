import { defineConfig } from 'vite';
import { copyFileSync } from 'fs';

export default defineConfig({
  publicDir: 'images',
  build: {
    outDir: 'dist',
    minify: 'esbuild',
    cssMinify: true,
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name].[hash][extname]',
        chunkFileNames: 'assets/[name].[hash].js',
        entryFileNames: 'assets/[name].[hash].js'
      }
    }
  },
  server: {
    port: 3000
  },
  plugins: [
    {
      name: 'copy-sw',
      closeBundle() {
        copyFileSync('sw.js', 'dist/sw.js');
      }
    }
  ]
});
