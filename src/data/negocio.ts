// Datos genéricos de demostración: reemplazar con los reales del negocio.
export const negocio = {
  nombre: 'Tapicería Tulipán',
  eslogan: 'Panchos y tapizado a medida en Cienfuegos',
  telefono: '+53 5555 5555',
  whatsapp: '5355555555', // solo dígitos, con código de país
  email: 'contacto@tapiceriatulipan.com',
  direccion: 'Reparto Tulipán',
  ciudad: 'Cienfuegos',
  provincia: 'Cienfuegos',
  cp: '55300',
  // Centro del reparto Tulipán según OpenStreetMap; afinar con el punto exacto del taller
  lat: 22.1516847,
  lng: -80.4288405,
  horario: 'Lun – Sáb · 8:00 a 17:00',
  instagram: 'https://instagram.com/',
  facebook: 'https://facebook.com/',
};

export const wa = (texto: string) =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(texto)}`;
