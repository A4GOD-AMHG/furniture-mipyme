import { getCollection, type CollectionEntry } from 'astro:content';

export type Servicio = CollectionEntry<'servicios'>;

export const obtenerServicios = async (): Promise<Servicio[]> =>
  (await getCollection('servicios')).sort((a, b) => a.data.orden - b.data.orden);
