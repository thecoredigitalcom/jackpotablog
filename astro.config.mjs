import { defineConfig } from 'astro/config';
import absoluteLinks from './src/integrations/absolute-links.mjs';

export default defineConfig({
  site: 'https://blogs.jackpota.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [absoluteLinks('https://blogs.jackpota.com')],
  markdown: { gfm: true, smartypants: false },
});
