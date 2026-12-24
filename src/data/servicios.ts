import type { NombreIcono } from './iconos';

export interface Servicio {
  i: NombreIcono;
  t: string;
  d: string;
}

export const servicios: Servicio[] = [
  { i: 'sofa', t: 'Juegos de panchos', d: 'Fabricamos juegos de sala completos: sofá, butacones y cojines con espuma de alta densidad y vivos a contraste.' },
  { i: 'layers', t: 'Retapizado y forrado', d: 'Le damos vida nueva a tu mueble viejo: desarmamos, reforzamos la estructura y lo forramos con la tela que elijas.' },
  { i: 'chair', t: 'Sillas y butacas', d: 'Asientos de comedor, butacas de balance, sillones de oficina y banquetas. Cambio de esponja y tapiz.' },
  { i: 'bed', t: 'Cabeceros de cama', d: 'Cabeceros acolchados lisos o en capitoné con botones forrados, a la medida de tu habitación.' },
  { i: 'scissors', t: 'Fundas a medida', d: 'Forros desmontables con cremallera, fáciles de quitar y lavar. Ideales para casas con niños y mascotas.' },
  { i: 'car', t: 'Tapicería de autos', d: 'Asientos, techos y paneles de puertas de autos clásicos y modernos. Costura reforzada para el uso diario.' },
];
