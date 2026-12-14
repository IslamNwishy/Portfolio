// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://islamnwishy.com',
  // Single static page: inline the small CSS so first paint needs no extra request.
  build: { inlineStylesheets: 'always' },
  vite: {
    build: {
      // Lightning CSS folds animation-timeline into the animation shorthand,
      // which browsers treat as invalid (timeline is reset-only there) and drop.
      cssMinify: 'esbuild',
    },
  },
});
