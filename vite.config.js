import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        entryFileNames: 'bundle.js',
        assetFileNames: '[name][extname]',
      }
    },
    minify: false, // set to 'esbuild' (fast) or 'terser' (max compression) to enable
  }
})
