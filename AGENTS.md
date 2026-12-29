# Reglas para el agente (opencode)

Este repo es la web de **Tapicería Tulipán**, una mipyme de Cienfuegos (Cuba) que forra y fabrica muebles: juegos de panchos, sofás, butacas, cabeceros, fundas y tapicería de autos.

Stack: **Astro + Tailwind CSS 4 + Vue 3 (solo islas) + shadcn-vue + TypeScript + pnpm**, todo en la última versión.

**NO es una SPA.** Es un sitio multipágina: Inicio `/`, Servicios `/servicios`, Catálogo `/catalogo` (muebles a la venta) y Contacto `/contacto`. Cada página es un archivo en `src/pages/`. Nada de `vue-router` ni `createApp().mount()`. URLs siempre en español, sin tildes.

La persona con la que trabajas **está aprendiendo a programar**. Tu trabajo no es solo escribir código: es que entienda lo que hace. Un revisor humano (el dueño del repo) aprueba cada Pull Request.

Lee también todo lo que hay en `docs/`: esas reglas son obligatorias.

## Objetivo número 1 de la web

Que un cliente **encuentre el servicio que busca** (en Google, en la web o por un enlace que le pasaron por WhatsApp) y **escriba por WhatsApp** al taller. Toda decisión se mide contra esto. Si una funcionalidad no ayuda a eso, no la hagas.

## Cómo trabajar con el estudiante

1. **Habla en español, sencillo.** Explica cada concepto nuevo en 2-3 líneas la primera vez que aparece (qué es un componente, una prop, una isla, un commit…).
2. **Sigue la hoja de ruta** `docs/07-hoja-de-ruta.md` **en orden**. Una tarea = una rama = un Pull Request. No mezcles tareas.
3. **Antes de escribir código**, di en una lista corta qué archivos vas a crear o tocar y por qué. Espera el "dale".
4. **Pasos pequeños.** Después de cada cambio, dile qué comando correr para verlo (`pnpm dev`, abrir `http://localhost:4321`) y qué debe ver.
5. **Cuando termines una tarea**, enséñale a hacer el commit y el PR con los comandos exactos de `docs/02-flujo-git.md`. Que él los escriba; tú explicas.
6. Si te pide algo que rompe una regla de `docs/04-prohibido.md`, **dile cuál regla y por qué**, y propón la forma correcta.
7. Si no sabes algo de Astro, Tailwind o Vue, búscalo en la documentación oficial antes de inventar.

## Reglas duras (nunca las rompas)

- **Nunca** hagas `git push` a `main` ni a `development`. Siempre rama nueva + PR hacia `development`.
- **Nunca** uses `git push --force`, `git reset --hard` ni borres ramas de otros sin que el estudiante entienda qué pasa.
- **Nunca** subas `.env`. Si agregas una variable, va en `.env`, en `.env.example` y en `env.schema` de `astro.config.mjs`.
- **Nunca** agregues una dependencia sin explicar para qué sirve y por qué no basta con lo que ya hay.
- **Nunca** uses Vue para algo que no tiene interacción. Si no hay estado ni eventos, es un componente `.astro`.
- Los mensajes de commit y los títulos de PR van **en inglés** con Conventional Commits (`feat`, `fix`, `refactor`, `style`, `docs`, `chore`…), en imperativo, minúscula, sin punto. Ver `docs/02-flujo-git.md`. El código del negocio, los textos de la web y las URLs siguen en español.
- **Nunca** dejes `console.log`, código comentado ni archivos sin usar en un commit.
- **Nunca** pongas el número de WhatsApp, el nombre del sitio o los créditos escritos a mano en un componente: salen de `astro:env` o de `src/data/`.
- Antes de decir "listo", corre `pnpm build` y confirma que termina sin errores.

## Mapa rápido

| Quiero…                                 | Va en…                                   |
| --------------------------------------- | ---------------------------------------- |
| Una página nueva (una URL)              | `src/pages/`                             |
| Un pedazo de interfaz reutilizable      | `src/components/` (ver docs/03)          |
| Un componente de shadcn-vue             | `pnpm dlx shadcn-vue@latest add <nombre>` → `src/components/ui/` |
| La estructura HTML común (head, SEO)    | `src/layouts/`                           |
| Datos del negocio, menús, listas        | `src/data/*.ts`                          |
| Textos de cada servicio / mueble en venta | `src/content/servicios/*.md`, `src/content/catalogo/*.md` |
| Fotos que Astro optimiza                | `src/assets/` (`galeria/` y `catalogo/` tienen imágenes provisionales) |
| Archivos que se sirven tal cual         | `public/` (favicon, robots.txt, og.jpg)  |
| Colores, fuentes, tamaños (tokens)      | `src/styles/global.css` dentro de `@theme` |

## Notas del revisor para opencode (léelas siempre)

1. **Todo en inglés, obligatorio:** nombres de rama, mensajes de commit, títulos de PR y comentarios en los PRs. El contenido de la web, el código del negocio y las URLs siguen en español.
2. **Explícale Git y GitHub antes de tocar ramas.** El estudiante dijo que no entiende las ramas que estás creando. Antes de crear, cambiar o borrar una rama:
   - di en una línea qué vas a hacer y por qué;
   - enséñale `git branch` y `git log --oneline --graph -10` para que vea dónde está;
   - recuérdale el modelo: `main` (publicado) ← `development` (trabajo junto) ← una rama por tarea. Un PR es pedir que tu rama entre a `development`;
   - **nunca** crees una rama que él no haya pedido o entendido. Una tarea, una rama.
   - Si una tarea depende de otra que aún no está fusionada, explícale que la rama nueva sale de la anterior y que el PR se debe mencionar en la descripción.
3. **Cada PR lleva la plantilla llena** (qué hice, tarea, casillas de "Cómo lo probé" y capturas). Cuando termine las correcciones de una revisión, que **comente en el PR** (en inglés) que está listo para revisar.
4. **Cuando toque el sitemap o el manifest, explícale para qué sirven:**
   - **Sitemap** (`sitemap-index.xml`, lo genera solo `@astrojs/sitemap` al hacer `pnpm build`): la lista de todas las páginas de la web para que Google las encuentre y las indexe. `public/robots.txt` le dice a Google dónde está. Si se agrega una página nueva, aparece sola en el sitemap. Después de publicar, se envía en Google Search Console.
   - **Manifest** (`public/manifest.webmanifest`): **no** sirve para indexar. Le dice al celular el nombre, el ícono y los colores de la web para cuando alguien la "instala" o la agrega a la pantalla de inicio.
5. Las tareas nuevas pedidas por el revisor están en `docs/07-hoja-de-ruta.md`, en **"Tareas extra del revisor"** (C a L). Van después de la Tarea 6 y antes de la 7, en orden.
6. **Títulos de PR:** al abrir el formulario con `--web`, GitHub pone el nombre de la rama como título. **Bórralo** y escribe solo `type(scope): description`. La plantilla se **llena**, no basta con abrirla.
7. **Si algo se ve raro (un ícono, un color), inspecciónalo con DevTools** y mira qué regla CSS lo cambia antes de tocar nada. Ejemplo real: una regla global `svg { fill: none }` convertía el ícono de WhatsApp en un contorno.

## Mantener el repo limpio (al terminar cada tarea)

La meta es que, cuando la web esté terminada, `docs/` solo tenga las reglas que siguen vigentes y este archivo describa el proyecto completo (lo que sirve un `AGENTS.md` de toda la vida). Por eso, **en el mismo PR de cada tarea**, en un commit aparte (`docs: update agents.md after <tarea>`):

1. **Borra de `docs/07-hoja-de-ruta.md` la sección de la tarea terminada.**
2. **Borra las guías que ya cumplieron su función** y quita sus enlaces del `README.md` y de este archivo. Por ejemplo, `docs/01-empezar.md` cuando todo está instalado.
3. **No borres las reglas permanentes**: `02-flujo-git.md`, `03-estructura-y-sintaxis.md`, `04-prohibido.md`, `05-env-y-seo.md` y `06-diseno.md`. Si algo cambia, actualízalas.
4. **Anota en "Estado del proyecto"** (abajo) lo que quedó hecho: páginas, componentes, colecciones, decisiones y convenciones nuevas. Escribe hechos cortos, no un diario.

Explícale al estudiante por qué se hace: la documentación vieja que ya no es verdad confunde más que no tener documentación.

## Estado del proyecto

### Hecho

- **Tarea 0, stack instalado:** Astro 7.5, Vue 3.5 (`@astrojs/vue`), Tailwind CSS 4.3 (`@tailwindcss/vite`) y `@astrojs/sitemap`, que genera `sitemap-index.xml` solo, al que apunta `public/robots.txt`. Base de shadcn-vue: `components.json`, `src/lib/utils.ts` (`cn`), alias `@/*` y los colores de shadcn en `global.css`, apuntando a la paleta de la tapicería.
- **Tarea 1, imágenes:** 9 fotos realistas generadas con ChatGPT, en JPG de calidad 82 (originales de 150 a 370 KB): 5 en `src/assets/galeria/` y 4 en `src/assets/catalogo/`. Astro genera las versiones AVIF/WebP al construir la web, así que **no** las conviertas a mano ni las muevas a `public/`. Son provisionales hasta que el taller pase fotos reales (se reemplazan con el mismo nombre). Las 5 de la galería ya se usan en Inicio con `<Image />` (Tarea 3); las 4 del catálogo se usarán en la Tarea 8.
- **Repo:** `main` y `development` protegidas (todo entra por PR; `main` requiere la aprobación del dueño por `CODEOWNERS`). Hay una plantilla de PR en `.github/`.
- **Tarea 2, `.env` conectado:** las 4 variables están declaradas en `env.schema` de `astro.config.mjs` y se leen con `astro:env/client`. `SITE_TITLE` se usa en el `<title>` y `og:site_name`; `WHATSAPP_NUMBER` en `src/lib/whatsapp.ts` (`linkWhatsApp`) y en el script del formulario; `AUTHOR_GITHUB_USER` y `AUTHOR_GITHUB_URL` en los créditos del pie. Ya no existen `negocio.whatsapp` ni `wa()`.
- **Tarea 3, `index.astro` partido en componentes:** `index.astro` tiene 39 líneas. Las secciones están en `src/components/sections/` (incluida `Galeria.astro` con las 5 fotos de `src/assets/galeria/` usando `<Image />`), header/footer/WhatsApp flotante/scripts en `src/components/layout/`, los íconos en `src/components/common/Icono.astro` (prop `nombre`) y las listas en `src/data/` (uno por archivo; `iconos.ts` solo tiene el tipo `NombreIcono`). La página se ve igual que antes salvo la galería nueva.
- **Tarea 4, navegación multipágina:** `src/data/navegacion.ts` define Inicio, Servicios, Catálogo y Contacto; Header y Footer lo leen (regla 4). Hay páginas en `src/pages/servicios/index.astro`, `src/pages/catalogo/index.astro`, `src/pages/contacto.astro` (por ahora "En construcción", cada una con su `title`/`description`) y `src/pages/404.astro` con enlaces a Inicio y WhatsApp. El menú del celular usa un `<button aria-expanded aria-controls>` con script propio y cierra con Esc; la página actual lleva `aria-current="page"`. `Layout.astro` incluye el enlace "Saltar al contenido" hacia `#contenido`, y cada `<nav>` tiene su `aria-label`.
- **Tarea 5, estilos en Tailwind:** `src/styles/global.css` solo tiene `@import`, `@theme` (colores `lienzo`, `lino`, `linea`, `tinta`, `tinta-suave`, `terracota`, `salvia`, `mostaza`, `whatsapp`, etc.; fuentes `titulo` y `texto`; sombras; radios; breakpoints `nav` 860px, `cols` 900px y `galeria` 720px), los colores de shadcn conectados a esos tokens, estilos base y unas pocas utilidades propias (`contenedor`, `seccion`, `tarjeta`, `rejilla-tarjetas`, `campo`, `reveal`, fondos `fondo-hero`, `fondo-contacto`, `fondo-tarjeta` y texturas `sw-*`). Además conserva lo que no se puede expresar en clases: `.pin span` y `.card-tip` de Leaflet, la impresión de la tarjeta y los `@keyframes`. Todos los componentes y páginas usan clases de Tailwind. Se agregaron `BotonWhatsApp.astro`, `Etiqueta.astro` y `EncabezadoSeccion.astro` en `common/`. La apariencia es la misma que antes.
- **Tarea 6, servicios con su propia página:** la colección `servicios` vive en `src/content.config.ts` con `glob` y schema (`titulo`, `descripcion` máx. 155, `imagen`, `imagenAlt`, `palabrasClave`, `mensajeWhatsApp`, `orden`). Hay 6 `.md` en `src/content/servicios/` (juegos de panchos, retapizado y forrado, sillas y butacas, cabeceros, fundas a medida y tapicería de autos). Las fotos son provisionales y reutilizan las existentes de `src/assets/catalogo/` y `src/assets/galeria/` (sin copiarlas); faltan fotos de cabecero y de asiento de auto. `src/pages/servicios/index.astro` lista con `TarjetaServicio.astro` y `src/pages/servicios/[slug].astro` genera una página por servicio con `getStaticPaths()` y `render()`, reutilizando `Proceso.astro` y `Faq.astro`. `Layout.astro` recibe `image` y genera el `og:image` en JPG de 1200 px con URL completa. En Inicio, `Servicios.astro` y `Contacto.astro` leen la colección (se borró `src/data/servicios.ts`); el orden se centraliza en `src/lib/servicios.ts` (`obtenerServicios`). El observador de `.reveal` se movió de `ScriptsInicio.astro` al `Layout` para que funcione en todas las páginas. Se agregó la utilidad `contenido-servicio` para el Markdown.
- **Extra A, enlaces solo entre páginas:** el logo del Header va a `/` y el botón "Ver trabajos" del Hero va a `/catalogo`. Se borraron los `id` de sección que ya nadie usaba; solo queda el enlace `#contenido` de "Saltar al contenido" y los `id` que usa el JavaScript (`menu-principal`, `form`, `map`, `tarjeta`, `print-card`).
- **Extra B, ícono de WhatsApp:** `BotonWhatsApp.astro` importa `src/assets/iconos/whatsapp-white.svg` y lo muestra al lado del texto, así lo llevan el botón del Header y el del Hero. `WhatsAppFlotante.astro` también usa ese ícono; ya no queda ningún `<path>` de WhatsApp copiado a mano.
- **Extra C, preguntas frecuentes animadas:** en `src/styles/global.css`, `interpolate-size: allow-keywords` en `:root` y una transición CSS de `block-size`, `opacity` y `content-visibility` (con `allow-discrete`) sobre `details::details-content`; se desactiva con `prefers-reduced-motion`. Sin Vue ni JavaScript.

### Siguiente

**Tareas extra del revisor (D–E)**, cuando el revisor apruebe la Extra C. Van en este orden y cada una en su rama: Extra D `feat/web-manifest` y Extra E `feat/page-transitions`. Después sigue la Tarea 7 (`feat/service-search`). Los pasos están en `docs/07-hoja-de-ruta.md`. Antes de empezar: `git switch development && git pull && pnpm install`.

### Cómo está el código ahora

- `src/pages/` tiene `index.astro`, `servicios/index.astro`, `servicios/[slug].astro`, `catalogo/index.astro`, `contacto.astro` y `404.astro`.
- Las secciones viven en `src/components/sections/`, el layout común en `src/components/layout/` (Header con menú móvil, Footer con navegación, WhatsAppFlotante, ScriptsInicio), los componentes chicos en `src/components/common/` (`Icono.astro`, `BotonWhatsApp.astro`, `Etiqueta.astro`, `EncabezadoSeccion.astro`, `TarjetaServicio.astro`) y los datos en `src/data/` (`negocio.ts`, `navegacion.ts`, `productos.ts`, `telas.ts`, `pasos.ts`, `opiniones.ts`, `faqs.ts`).
- `src/content.config.ts` define la colección `servicios`; sus textos están en `src/content/servicios/*.md` y sus imágenes provisionales salen de `src/assets/catalogo/` y `src/assets/galeria/`.
- `src/layouts/Layout.astro` tiene SEO, Open Graph con imagen JPG por página, JSON-LD de negocio local y FAQ, y el Header/Footer/WhatsApp una sola vez. **Consérvalo** al mover cosas.
- Los estilos están en Tailwind CSS 4; los tokens y utilidades compartidas se editan en `src/styles/global.css` dentro de `@theme` y `@utility`.

### Comandos

| Comando                | Qué hace                                                        |
| ---------------------- | --------------------------------------------------------------- |
| `pnpm dev`             | Servidor de desarrollo en http://localhost:4321                 |
| `pnpm astro dev stop`  | Apaga el servidor si quedó corriendo en segundo plano (Astro 7) |
| `pnpm build`           | Construye la web en `dist/`. Debe pasar antes de cada PR        |
| `pnpm preview`         | Sirve lo que hay en `dist/` para probar el build                |
