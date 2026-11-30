import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [VitePWA({
    registerType: 'autoUpdate',
    manifest: false,
    includeAssets: ['icon.svg', 'manifest.json']
  })],
  build: { outDir: 'dist' }
});
