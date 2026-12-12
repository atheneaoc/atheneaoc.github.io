// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkDirective from 'remark-directive';
import remarkEditorial from './src/lib/remark-editorial.mjs';
import { SITE } from './src/config/site.ts';

// Static site: `npm run build` writes plain HTML/CSS/JS/images to /dist.
export default defineConfig({
  site: SITE.url,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    remarkPlugins: [remarkDirective, remarkEditorial],
  },
  image: {
    layout: 'constrained',
    responsiveStyles: false,
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es', ca: 'ca' } },
    }),
  ],
});
