// @ts-check
import { defineConfig } from 'astro/config';

import articleTextOnly from './src/integrations/article-text-only.mjs';

// https://astro.build/config
// Articles are plain Markdown; keep the MDX integration off.
export default defineConfig({
  site: 'https://threatpedia.wiki',
  output: 'static',
  integrations: [articleTextOnly()],
  // Keep every script in its own file: the page policy blocks inline scripts.
  vite: { build: { assetsInlineLimit: 0 } },
});
