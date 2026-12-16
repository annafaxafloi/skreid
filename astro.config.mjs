import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://skreid.is',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
});
