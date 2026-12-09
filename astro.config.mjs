import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are set by the deploy workflow (see README).
// Defaults match the final setup on the custom domain.
const site = process.env.SITE_URL || 'https://frantiseklachman.com';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
