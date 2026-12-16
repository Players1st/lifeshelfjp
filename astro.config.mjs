// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages + カスタムドメイン（lifeshelf.jp）前提。base はルート。
export default defineConfig({
  site: 'https://lifeshelf.jp',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
