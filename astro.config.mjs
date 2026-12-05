// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { lingui } from '@lingui/vite-plugin';

// Absolute URLs for canonical, hreflang, sitemap and Open Graph tags.
const site = process.env.SITE_URL || 'https://denoms.muszarski.com';

// Fully static site (Astro's default output, no adapter, no server code).
// Redirects (/ by language, pre-i18n URLs like /quiz → /en/quiz) and headers live in vercel.json.
export default defineConfig({
  site,
  // Canonical URLs have no trailing slash (/en/councils); sitemap and Vercel follow suit.
  trailingSlash: 'never',
  integrations: [
    svelte(),
    // One sitemap with xhtml:link hreflang alternates for /en and /pl; the "/" redirect and 404 are excluded.
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', pl: 'pl' } },
      filter: (page) => /\/(en|pl)(\/|$)/.test(new URL(page).pathname),
    }),
  ],
  vite: { plugins: [tailwindcss(), lingui()] },
});
