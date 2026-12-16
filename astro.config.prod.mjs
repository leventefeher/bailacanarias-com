import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Production config — no node adapter, no keystatic (CMS is local-only)
export default defineConfig({
  site: 'https://www.bailacanarias.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    react(),
    sitemap({
      // /what-is-bachata/ points its canonical at the blog post, so only the post is listed
      filter: (page) => page !== 'https://www.bailacanarias.com/what-is-bachata/',
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
