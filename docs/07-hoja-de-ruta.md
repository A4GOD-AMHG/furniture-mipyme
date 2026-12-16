# 7. Hoja de ruta: las tareas en orden

Cada tarea es **una rama y un Pull Request** hacia `development` (ver [02-flujo-git.md](./02-flujo-git.md)). No empieces la siguiente hasta que el revisor apruebe la anterior. Si una tarea es muy grande, divídela en varios PRs (por ejemplo, la 5 se puede hacer sección por sección).

**Qué hay ahora:** una sola página (`src/pages/index.astro`, ~370 líneas) con todo adentro: datos, secciones, un mapa con Leaflet y un formulario que abre WhatsApp. Los estilos están en CSS normal (`src/styles/global.css`). Vue, Tailwind y shadcn-vue ya están instalados pero todavía no se usan.

**A dónde vamos:** un sitio **multipágina** (no SPA) con Inicio, Servicios, Catálogo y Contacto, donde cada servicio y cada mueble en venta tiene su página con su foto al compartir por WhatsApp, y desde cualquier parte se llega a WhatsApp con un clic.

---

## Tarea 0 — Instalar el stack ✅ (ya hecha por el revisor)

Ya están instalados, en su última versión: Astro, Vue (`@astrojs/vue`), Tailwind CSS 4 (`@tailwindcss/vite`), el sitemap (`@astrojs/sitemap`) y la base de shadcn-vue (`components.json`, `src/lib/utils.ts` y sus colores en `global.css`, apuntando a la paleta de la tapicería). Mira `astro.config.mjs` para ver cómo se conectan.

Tú no tienes que hacer nada aquí, solo `pnpm install` después de `git pull`.

## Tarea 1 — Generar las imágenes con ChatGPT · rama `chore/imagenes`

**Aprendes:** el flujo completo de Git (rama → commit → push → PR) sin tocar código todavía, y cómo se manejan las imágenes en una web.

1. Sigue **[08-imagenes.md](./08-imagenes.md)** paso a paso: genera las 9 imágenes en ChatGPT, comprímelas con Squoosh y guárdalas con el nombre y la carpeta exactos de la tabla.
2. Haz **un commit por grupo**, en inglés:
   - `chore(images): add workshop gallery photos`
   - `chore(images): add catalog sofa photos`
3. Todavía no las uses en el código: eso viene en las tareas siguientes (galería en la 3 y la 6, catálogo en la 8).

**Listo cuando:** están las 9 en `src/assets/galeria/` y `src/assets/catalogo/`, cada una pesa menos de 500 KB y pasa la lista de revisión de [08-imagenes.md](./08-imagenes.md).

## Tarea 2 — Conectar el `.env` · rama `feat/variables-entorno`

**Aprendes:** variables de entorno, `astro:env`, importar módulos.

1. Sigue [05-env-y-seo.md](./05-env-y-seo.md), sección "Paso a paso".
2. Crea `src/lib/whatsapp.ts` con `linkWhatsApp(mensaje)`.
3. Cambia todos los `wa(...)` de `index.astro` por `linkWhatsApp(...)`. Borra `wa` y el campo `whatsapp` de `src/data/negocio.ts`.
4. El `<title>` y `og:site_name` usan `SITE_TITLE`.
5. Agrega en el pie de página: "Web hecha por @tu-usuario" con enlace a tu GitHub, sacado del `.env`.

**Listo cuando:** cambias `WHATSAPP_NUMBER` en `.env`, reinicias `pnpm dev`, y todos los botones de WhatsApp usan el número nuevo. Si borras una variable del `.env`, `pnpm dev` da error diciendo cuál falta.

## Tarea 3 — Partir `index.astro` en componentes · rama `refactor/partir-index`

**Aprendes:** componentes, props, `<slot />`, separar datos de vista.

1. Mueve las listas (`servicios`, `productos`, `telas`, `pasos`, `opiniones`, `faqs`) a archivos en `src/data/` (uno por lista).
2. Mueve los íconos a `src/components/common/Icono.astro` (recibe `nombre` como prop).
3. Saca cada `<section>` a `src/components/sections/` y el header y el footer a `src/components/layout/`.
4. Deja `index.astro` cortito: el `Layout` y la lista de secciones.
5. Agrega una sección `Galeria.astro` con las 5 fotos de `src/assets/galeria/` usando `<Image />` (ver [08-imagenes.md](./08-imagenes.md)). Es lo único nuevo que se ve en esta tarea.

**Regla:** aparte de la galería, la página se tiene que ver **exactamente igual** que antes. Esto es un *refactor*: cambia cómo está organizado el código, no lo que se ve. Compara con capturas de antes.

**Listo cuando:** `index.astro` tiene menos de 40 líneas y ningún componente pasa de ~150.

## Tarea 4 — Navegación multipágina · rama `feat/navegacion`

**Aprendes:** rutas por archivos, accesibilidad de menús.

1. Crea `src/data/navegacion.ts` con: Inicio `/`, Servicios `/servicios`, Catálogo `/catalogo`, Contacto `/contacto`.
2. Header y Footer leen de ahí (regla 4 de [04-prohibido.md](./04-prohibido.md)).
3. Crea las páginas `servicios/index.astro`, `catalogo/index.astro` y `contacto.astro` con un título y "En construcción" por ahora. Cada una con su propio `title` y `description`.
4. Menú del celular: un `<button aria-expanded aria-controls>` con un `<script>` pequeño en el `.astro` (no hace falta Vue). Que cierre con Esc.
5. Marca la página actual en el menú con `aria-current="page"` (compara `Astro.url.pathname`).
6. Crea `src/pages/404.astro` con un enlace a Inicio y otro a WhatsApp.
7. Agrega el enlace "Saltar al contenido" y `aria-label` a cada `<nav>`.

**Listo cuando:** puedes navegar las 4 páginas desde el menú en celular y en PC, y solo con el teclado (Tab, Enter, Esc).

## Tarea 5 — Pasar los estilos a Tailwind · rama `style/tailwind-<seccion>` (varios PRs)

**Aprendes:** Tailwind, tokens de diseño, mobile first.

1. Primer PR: en `global.css`, agrega `@import "tailwindcss";` y pasa los colores y fuentes de `:root` a `@theme` (ver [03-estructura-y-sintaxis.md](./03-estructura-y-sintaxis.md)). Conecta los colores de shadcn (`--primary`, etc.) a esos tokens.
2. Un PR por cada componente o sección: cambia sus clases CSS por clases de Tailwind y **borra** el CSS viejo que ya no se usa.
3. Revisa [06-diseno.md](./06-diseno.md) en cada sección.

**Listo cuando:** `global.css` solo tiene el `@import`, `@theme`, estilos base y casi nada más.

## Tarea 6 — Servicios con su propia página · rama `feat/paginas-servicios`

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

## Tarea 7 — Buscador de servicios (primera isla de Vue) · rama `feat/buscador-servicios`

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

## Tarea 8 — Catálogo (muebles a la venta) · rama `feat/catalogo`

**Aprendes:** reutilizar lo de la tarea 5 en otra colección.

1. Colección `catalogo` en `content.config.ts` (las fotos ya están en `src/assets/catalogo/` desde la Tarea 1): `titulo`, `descripcion`, `precio` (número), `moneda` (`z.enum(['CUP', 'USD', 'MLC'])`), `estado` (`z.enum(['disponible', 'reservado', 'vendido'])`), `fotos` (lista de `image()`), `medidas`, `tela`.
2. `/catalogo`: los disponibles primero. Los vendidos se muestran apagados con la etiqueta "Vendido" (sirven de muestra del trabajo).
3. `/catalogo/[slug]`: galería, precio, medidas y botón *"Me interesa"* que abre WhatsApp con el nombre del mueble y su URL en el mensaje.
4. Cada mueble con su `og:image`: así el dueño comparte el enlace en grupos de WhatsApp y sale la foto.
5. Reutiliza componentes de la tarea 5. Si copias y pegas, para y haz un componente (regla 3 y 6).

**Listo cuando:** compartir `/catalogo/<slug>` muestra la foto de ese mueble, y el mensaje de WhatsApp dice qué mueble es.

## Tarea 9 — Contacto · rama `feat/contacto`

**Aprendes:** formularios accesibles, una isla Vue con shadcn-vue.

1. Mueve el mapa y el formulario que hoy están en Inicio a `/contacto`.
2. Convierte el formulario en `src/components/islands/FormularioContacto.vue` (`client:visible`): nombre, qué mueble, qué necesita (un `select` con los servicios), reparto/municipio. Al enviar arma el texto y abre WhatsApp. **No hay servidor**: no guardes nada.
3. Usa componentes de shadcn-vue para los campos (`pnpm dlx shadcn-vue@latest add input select button label`).
4. Cada campo con su `<label>`. Errores escritos en texto, no solo en rojo.
5. Muestra también: teléfono (enlace `tel:`), horario, dirección y el enlace "Cómo llegar" a OpenStreetMap.

**Listo cuando:** llenas el formulario en el celular y se abre WhatsApp con un mensaje ordenado y legible.

## Tarea 10 — Botón de WhatsApp siempre visible · rama `feat/whatsapp-flotante`

1. `src/components/layout/WhatsAppFlotante.astro` (sin Vue, no tiene estado): en el celular, una barra fija abajo; en PC, un botón redondo abajo a la derecha.
2. Se pone una vez en el `Layout`, así sale en todas las páginas.
3. En la página de un servicio o de un mueble, el mensaje menciona ese servicio o mueble (pásalo como prop desde el `Layout`).
4. Que no tape el pie de página ni el contenido (deja espacio abajo).

## Tarea 11 — Imágenes y dominio · rama `chore/imagenes-dominio`

1. Cambia `public/img/taller.webp` por `src/assets/galeria/tela-sobre-espuma.jpg` y `public/img/sala.webp` por una foto de `src/assets/`. Borra `public/img/`. Todas las fotos con `<Image />` de `astro:assets`, `alt` descriptivo y `width`.
2. El sitemap ya se genera solo (`@astrojs/sitemap`). Después de `pnpm build`, abre `dist/sitemap-0.xml` y comprueba que salen todas las páginas.
3. Pon el dominio real en `site` de `astro.config.mjs` (pregúntale al revisor).

## Tarea 12 — Revisión final · rama `chore/revision-final`

1. Lighthouse (DevTools → Lighthouse, modo celular) en Inicio, un servicio, Catálogo y Contacto. Objetivo: 90+ en todo.
2. Pasa por [04-prohibido.md](./04-prohibido.md) y [06-diseno.md](./06-diseno.md) completos.
3. Prueba con el celular de alguien mayor: ¿encuentra un servicio y escribe por WhatsApp sin ayuda?
4. Cuando esté publicado: comparte cada tipo de página por WhatsApp y comprueba la foto y el texto.

---

## Ideas para después (solo si el revisor dice que sí)

- Galería de "antes y después" en cada servicio.
- Página por municipio ("Tapicería en Palmira") si la gente busca así.
- Varios números de WhatsApp (ventas / taller) elegidos según la página.
