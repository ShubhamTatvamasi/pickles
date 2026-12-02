import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://shubhamtatvamasi.com',
  base: '/pickles',
  trailingSlash: 'always',
  integrations: [svelte(), sitemap()],
  build: {
    format: 'directory',
  },
  devToolbar: {
    enabled: false,
  },
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
