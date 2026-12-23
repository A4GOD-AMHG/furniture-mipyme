import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const servicios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicios' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      descripcion: z.string().max(155),
      imagen: image(),
      imagenAlt: z.string(),
      palabrasClave: z.array(z.string()),
      mensajeWhatsApp: z.string(),
      orden: z.number(),
    }),
});

export const collections = { servicios };
