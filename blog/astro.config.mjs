import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dvero-studio.vercel.app/blog',
  base: '/blog',
  build: {
    format: 'directory',
  },
});
