import { defineConfig, envField } from 'astro/config';
import vue from '@astrojs/vue';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Cambiar por el dominio real antes de publicar (usado en canonical, Open Graph y sitemap)
export default defineConfig({
  site: 'https://tapiceriatulipan.com',
  integrations: [vue(), sitemap()],
  env: {
    schema: {
      SITE_TITLE: envField.string({ context: 'client', access: 'public' }),
      AUTHOR_GITHUB_USER: envField.string({ context: 'client', access: 'public' }),
      AUTHOR_GITHUB_URL: envField.string({ context: 'client', access: 'public', url: true }),
      WHATSAPP_NUMBER: envField.string({ context: 'client', access: 'public' }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
