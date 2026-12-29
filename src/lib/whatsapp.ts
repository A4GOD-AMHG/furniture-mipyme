import { WHATSAPP_NUMBER } from 'astro:env/client';

export const linkWhatsApp = (mensaje: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
