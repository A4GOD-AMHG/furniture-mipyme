# 7. Hoja de ruta: las tareas en orden

Cada tarea es **una rama y un Pull Request** hacia `development` (ver [02-flujo-git.md](./02-flujo-git.md)). No empieces la siguiente hasta que el revisor apruebe la anterior. Si una tarea es muy grande, divídela en varios PRs (por ejemplo, la 4 se puede hacer sección por sección).

**Qué hay ahora:** una sola página (`src/pages/index.astro`, ~370 líneas) con todo adentro: datos, secciones, un mapa con Leaflet y un formulario que abre WhatsApp. Los estilos están en CSS normal (`src/styles/global.css`). Vue, Tailwind y shadcn-vue se instalan en la Tarea 0.

**A dónde vamos:** un sitio **multipágina** (no SPA) con Inicio, Servicios, Catálogo y Contacto, donde cada servicio y cada mueble en venta tiene su página con su foto al compartir por WhatsApp, y desde cualquier parte se llega a WhatsApp con un clic.

---

## Tarea 0 — Instalar el stack (la hace el revisor) · rama `chore/instalar-stack`

Todo en la última versión (`latest`). Ya están listos `components.json` (shadcn-vue) y el alias `@/*` en `tsconfig.json`.

```bash
git switch development && git pull && git switch -c chore/instalar-stack

# 1. Astro a la última versión (actualiza también sus integraciones)
pnpm dlx @astrojs/upgrade

# 2. Vue y Tailwind (edita astro.config.mjs solo)
pnpm astro add vue tailwind --yes

# 3. shadcn-vue (usa el components.json que ya existe)
pnpm dlx shadcn-vue@latest init

pnpm build
```

Después de `init`, revisa `src/styles/global.css`: shadcn agrega `@import "tailwindcss"` y sus variables (`--primary`, `--background`…). Apúntalas a la paleta de la tapicería (terracota, lino, tinta) en vez del gris por defecto. El CSS viejo de la página se queda hasta la Tarea 4.

**Listo cuando:** `pnpm build` pasa y la página se ve igual que antes.

## Tarea 1 — Conectar el `.env` · rama `feat/variables-entorno`

**Aprendes:** variables de entorno, `astro:env`, importar módulos.

1. Sigue [05-env-y-seo.md](./05-env-y-seo.md), sección "Paso a paso".
2. Crea `src/lib/whatsapp.ts` con `linkWhatsApp(mensaje)`.
3. Cambia todos los `wa(...)` de `index.astro` por `linkWhatsApp(...)`. Borra `wa` y el campo `whatsapp` de `src/data/negocio.ts`.
4. El `<title>` y `og:site_name` usan `SITE_TITLE`.
5. Agrega en el pie de página: "Web hecha por @tu-usuario" con enlace a tu GitHub, sacado del `.env`.

**Listo cuando:** cambias `WHATSAPP_NUMBER` en `.env`, reinicias `pnpm dev`, y todos los botones de WhatsApp usan el número nuevo. Si borras una variable del `.env`, `pnpm dev` da error diciendo cuál falta.

## Tarea 2 — Partir `index.astro` en componentes · rama `refactor/partir-index`

**Aprendes:** componentes, props, `<slot />`, separar datos de vista.

1. Mueve las listas (`servicios`, `productos`, `telas`, `pasos`, `opiniones`, `faqs`) a archivos en `src/data/` (uno por lista).
2. Mueve los íconos a `src/components/common/Icono.astro` (recibe `nombre` como prop).
3. Saca cada `<section>` a `src/components/sections/` y el header y el footer a `src/components/layout/`.
4. Deja `index.astro` cortito: el `Layout` y la lista de secciones.

**Regla:** la página se tiene que ver **exactamente igual** que antes. Esto es un *refactor*: cambia cómo está organizado el código, no lo que se ve. Compara con capturas de antes.

**Listo cuando:** `index.astro` tiene menos de 40 líneas y ningún componente pasa de ~150.

## Tarea 3 — Navegación multipágina · rama `feat/navegacion`

**Aprendes:** rutas por archivos, accesibilidad de menús.

1. Crea `src/data/navegacion.ts` con: Inicio `/`, Servicios `/servicios`, Catálogo `/catalogo`, Contacto `/contacto`.
2. Header y Footer leen de ahí (regla 4 de [04-prohibido.md](./04-prohibido.md)).
3. Crea las páginas `servicios/index.astro`, `catalogo/index.astro` y `contacto.astro` con un título y "En construcción" por ahora. Cada una con su propio `title` y `description`.
4. Menú del celular: un `<button aria-expanded aria-controls>` con un `<script>` pequeño en el `.astro` (no hace falta Vue). Que cierre con Esc.
5. Marca la página actual en el menú con `aria-current="page"` (compara `Astro.url.pathname`).
6. Crea `src/pages/404.astro` con un enlace a Inicio y otro a WhatsApp.
7. Agrega el enlace "Saltar al contenido" y `aria-label` a cada `<nav>`.

**Listo cuando:** puedes navegar las 4 páginas desde el menú en celular y en PC, y solo con el teclado (Tab, Enter, Esc).

## Tarea 4 — Pasar los estilos a Tailwind · rama `style/tailwind-<seccion>` (varios PRs)

**Aprendes:** Tailwind, tokens de diseño, mobile first.

1. Primer PR: en `global.css`, agrega `@import "tailwindcss";` y pasa los colores y fuentes de `:root` a `@theme` (ver [03-estructura-y-sintaxis.md](./03-estructura-y-sintaxis.md)). Conecta los colores de shadcn (`--primary`, etc.) a esos tokens.
2. Un PR por cada componente o sección: cambia sus clases CSS por clases de Tailwind y **borra** el CSS viejo que ya no se usa.
3. Revisa [06-diseno.md](./06-diseno.md) en cada sección.

**Listo cuando:** `global.css` solo tiene el `@import`, `@theme`, estilos base y casi nada más.

## Tarea 5 — Servicios con su propia página · rama `feat/paginas-servicios`

**Aprendes:** content collections, rutas dinámicas, `getStaticPaths`, SEO por página. **Es la tarea más importante.**

1. En `src/content.config.ts` define la colección `servicios`:

   ```ts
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
         palabrasClave: z.array(z.string()), // cómo lo busca la gente: "forrar", "pancho", "sofá"…
         mensajeWhatsApp: z.string(),
         orden: z.number(),
       }),
   });

   export const collections = { servicios };
   ```

2. Crea un `.md` por servicio en `src/content/servicios/` (juegos de panchos, retapizado y forrado, sillas y butacas, cabeceros, fundas a medida, tapicería de autos). El texto largo va debajo del frontmatter. Pon las fotos en `src/assets/servicios/`.
3. `src/pages/servicios/index.astro`: lista todos los servicios ordenados por `orden`, con `TarjetaServicio.astro`.
4. `src/pages/servicios/[slug].astro`: una página por servicio con `getStaticPaths()`. Arriba foto + título + botón de WhatsApp con `mensajeWhatsApp`. Abajo el texto, el proceso, preguntas frecuentes y otros servicios.
5. El `Layout` recibe `image` y genera el `og:image` en JPG (ver [05-env-y-seo.md](./05-env-y-seo.md)).
6. En Inicio, la sección de servicios lee de la colección (ya no de `src/data/`).

**Listo cuando:** `pnpm build` genera `dist/servicios/<slug>/index.html` para cada servicio, y en el código fuente de cada una hay un `og:title`, `og:description` y `og:image` distintos con URL completa.

## Tarea 6 — Buscador de servicios (primera isla de Vue) · rama `feat/buscador-servicios`

**Aprendes:** Vue (`ref`, `computed`, `v-model`, `v-for`), islas, `client:visible`.

El cliente escribe como habla ("forrar sillas", "esponja", "cabecero", "carro") y le salen los servicios que coinciden.

1. Crea `src/components/islands/BuscadorServicios.vue`. Recibe por props solo `slug`, `titulo`, `descripcion` y `palabrasClave` de cada servicio (regla 7).
2. Busca **sin importar tildes ni mayúsculas**:

   ```ts
   const normalizar = (texto: string) =>
     texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
   ```

3. Compara contra título, descripción y palabras clave. Que funcione con varias palabras ("forrar sofa").
4. **Si no encuentra nada**, no muestres "Sin resultados" y ya: muestra un botón *"No lo veo. Preguntar por WhatsApp"* con el texto que escribió el cliente en el mensaje. **Esto es clave:** nadie se va sin poder escribir.
5. Ponlo arriba en `/servicios` y en el hero de Inicio, con `client:visible`.
6. Sin JavaScript (o mientras carga) la lista completa de servicios igual se tiene que ver.

**Listo cuando:** escribir "tapizar carro", "cabesero" (mal escrito, debe salir algo o el botón de WhatsApp) y "SOFÁ" da resultados razonables, y el JS de la isla solo se descarga al bajar hasta el buscador (míralo en DevTools → Network).

## Tarea 7 — Catálogo (muebles a la venta) · rama `feat/catalogo`

**Aprendes:** reutilizar lo de la tarea 5 en otra colección.

1. Colección `catalogo` en `content.config.ts`: `titulo`, `descripcion`, `precio` (número), `moneda` (`z.enum(['CUP', 'USD', 'MLC'])`), `estado` (`z.enum(['disponible', 'reservado', 'vendido'])`), `fotos` (lista de `image()`), `medidas`, `tela`.
2. `/catalogo`: los disponibles primero. Los vendidos se muestran apagados con la etiqueta "Vendido" (sirven de muestra del trabajo).
3. `/catalogo/[slug]`: galería, precio, medidas y botón *"Me interesa"* que abre WhatsApp con el nombre del mueble y su URL en el mensaje.
4. Cada mueble con su `og:image`: así el dueño comparte el enlace en grupos de WhatsApp y sale la foto.
5. Reutiliza componentes de la tarea 5. Si copias y pegas, para y haz un componente (regla 3 y 6).

**Listo cuando:** compartir `/catalogo/<slug>` muestra la foto de ese mueble, y el mensaje de WhatsApp dice qué mueble es.

## Tarea 8 — Contacto · rama `feat/contacto`

**Aprendes:** formularios accesibles, una isla Vue con shadcn-vue.

1. Mueve el mapa y el formulario que hoy están en Inicio a `/contacto`.
2. Convierte el formulario en `src/components/islands/FormularioContacto.vue` (`client:visible`): nombre, qué mueble, qué necesita (un `select` con los servicios), reparto/municipio. Al enviar arma el texto y abre WhatsApp. **No hay servidor**: no guardes nada.
3. Usa componentes de shadcn-vue para los campos (`pnpm dlx shadcn-vue@latest add input select button label`).
4. Cada campo con su `<label>`. Errores escritos en texto, no solo en rojo.
5. Muestra también: teléfono (enlace `tel:`), horario, dirección y el enlace "Cómo llegar" a OpenStreetMap.

**Listo cuando:** llenas el formulario en el celular y se abre WhatsApp con un mensaje ordenado y legible.

## Tarea 9 — Botón de WhatsApp siempre visible · rama `feat/whatsapp-flotante`

1. `src/components/layout/WhatsAppFlotante.astro` (sin Vue, no tiene estado): en el celular, una barra fija abajo; en PC, un botón redondo abajo a la derecha.
2. Se pone una vez en el `Layout`, así sale en todas las páginas.
3. En la página de un servicio o de un mueble, el mensaje menciona ese servicio o mueble (pásalo como prop desde el `Layout`).
4. Que no tape el pie de página ni el contenido (deja espacio abajo).

## Tarea 10 — Imágenes, sitemap y robots · rama `chore/imagenes-sitemap`

1. Mueve las fotos de `public/img/` a `src/assets/` y usa `<Image />` de `astro:assets` con `alt` descriptivo y `width`.
2. Instala el sitemap: `pnpm astro add sitemap`. Borra `public/sitemap.xml` (ahora se genera solo) y apunta `robots.txt` a `/sitemap-index.xml`.
3. Pon el dominio real en `site` de `astro.config.mjs` (pregúntale al revisor).

## Tarea 11 — Revisión final · rama `chore/revision-final`

1. Lighthouse (DevTools → Lighthouse, modo celular) en Inicio, un servicio, Catálogo y Contacto. Objetivo: 90+ en todo.
2. Pasa por [04-prohibido.md](./04-prohibido.md) y [06-diseno.md](./06-diseno.md) completos.
3. Prueba con el celular de alguien mayor: ¿encuentra un servicio y escribe por WhatsApp sin ayuda?
4. Cuando esté publicado: comparte cada tipo de página por WhatsApp y comprueba la foto y el texto.

---

## Ideas para después (solo si el revisor dice que sí)

- Galería de "antes y después" en cada servicio.
- Página por municipio ("Tapicería en Palmira") si la gente busca así.
- Varios números de WhatsApp (ventas / taller) elegidos según la página.
