import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Cambiar por el dominio real antes de publicar (usado en canonical, Open Graph y sitemap)
export default defineConfig({
  site: 'https://tapiceriatulipan.com',
  integrations: [vue(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
