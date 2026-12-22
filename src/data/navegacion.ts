export interface EnlaceNav {
  href: string;
  texto: string;
}

export const navegacion: EnlaceNav[] = [
  { href: '/', texto: 'Inicio' },
  { href: '/servicios', texto: 'Servicios' },
  { href: '/catalogo', texto: 'Catálogo' },
  { href: '/contacto', texto: 'Contacto' },
];
