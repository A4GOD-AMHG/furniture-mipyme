export interface Producto {
  tag: string;
  t: string;
  d: string;
  tela: string;
  sw: string;
}

export const productos: Producto[] = [
  { tag: 'Más pedido', t: 'Juego de panchos clásico', d: 'Sofá de 3 plazas + 2 butacones, cojines sueltos con cremallera y vivos.', tela: 'Chenille', sw: 'sw-chenille' },
  { tag: 'Moderno', t: 'Sofá esquinero en L', d: 'Seccional a la medida de tu sala, con asientos firmes y respaldo mullido.', tela: 'Lino', sw: 'sw-lino' },
  { tag: 'Restauración', t: 'Butacón colonial', d: 'Restauramos la madera original y tapizamos en capitoné con botones a mano.', tela: 'Terciopelo', sw: 'sw-terciopelo' },
  { tag: 'Práctico', t: 'Cojines de pancho', d: 'Reposición de cojines de asiento y respaldo con espuma nueva de 28–32 kg/m³.', tela: 'Lona', sw: 'sw-lona' },
  { tag: 'Dormitorio', t: 'Cabecero capitoné', d: 'Cabecero tapizado con botones forrados, para camas personales, camera y king.', tela: 'Terciopelo', sw: 'sw-mostaza' },
  { tag: 'Exterior', t: 'Panchos de terraza', d: 'Telas náuticas que resisten sol, salitre y humedad. Perfectos para portales y patios.', tela: 'Semipiel', sw: 'sw-semipiel' },
];
