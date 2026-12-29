# 7. Hoja de ruta: las tareas en orden

Cada tarea es **una rama y un Pull Request** hacia `development` (ver [02-flujo-git.md](./02-flujo-git.md)). No empieces la siguiente hasta que el revisor apruebe la anterior. Si una tarea es muy grande, divídela en varios PRs.

**Qué hay ahora:** un sitio multipágina con Inicio (`/`), Servicios (`/servicios`) y una página por servicio generada desde la colección `servicios` (`/servicios/<slug>`), Catálogo (`/catalogo`), Contacto (`/contacto`) y 404. `index.astro` arma la página con componentes en `src/components/sections/` y `src/components/layout/`, los íconos en `src/components/common/Icono.astro` y las listas y el menú en `src/data/`. Incluye la galería con las 5 fotos de `src/assets/galeria/`, un mapa con Leaflet y un formulario que abre WhatsApp. El menú tiene versión de celular accesible y enlace "Saltar al contenido". Los estilos están en Tailwind CSS 4 con tokens en `@theme` (`src/styles/global.css`). Cada página de servicio tiene su propio `og:image` en JPG. Vue y shadcn-vue ya están instalados pero todavía no se usan.

**A dónde vamos:** un sitio **multipágina** (no SPA) con Inicio, Servicios, Catálogo y Contacto, donde cada servicio y cada mueble en venta tiene su página con su foto al compartir por WhatsApp, y desde cualquier parte se llega a WhatsApp con un clic.

---

## Tarea 0 — Instalar el stack ✅ (ya hecha por el revisor)

Ya están instalados, en su última versión: Astro, Vue (`@astrojs/vue`), Tailwind CSS 4 (`@tailwindcss/vite`), el sitemap (`@astrojs/sitemap`) y la base de shadcn-vue (`components.json`, `src/lib/utils.ts` y sus colores en `global.css`, apuntando a la paleta de la tapicería). Mira `astro.config.mjs` para ver cómo se conectan.

Tú no tienes que hacer nada aquí, solo `pnpm install` después de `git pull`.

## Tareas extra del revisor (después de la 6, antes de la 7, en este orden)

Cada una es **su propia rama y su propio PR**, en inglés. No las mezcles con otras tareas.

### Extra C — Preguntas frecuentes con animación al abrir y cerrar · rama `feat/faq-animation`

Las preguntas son `<details>`. Que se abran y se cierren con una transición suave de altura y opacidad, de entrada y de salida.

- **Hazlo con CSS, sin Vue ni JavaScript:** `interpolate-size: allow-keywords` y una transición sobre `::details-content` (`block-size` y `opacity`). Opencode: busca la documentación actual de esas propiedades antes de escribirlas.
- En navegadores viejos simplemente abre sin animación, y está bien.
- Respeta `prefers-reduced-motion` (sin animación para quien lo pidió).

**Listo cuando:** abrir y cerrar una pregunta se ve suave en Chrome, y con "reducir movimiento" activado abre sin animar.

### Extra D — Manifest de la web · rama `feat/web-manifest`

1. Crea `public/manifest.webmanifest` con `name`, `short_name`, `description`, `lang: "es-CU"`, `start_url: "/"`, `display: "standalone"`, `background_color`, `theme_color` (los de la paleta) e `icons` (el favicon y un PNG de 512×512).
2. Enlázalo en el `<head>` de `Layout.astro`: `<link rel="manifest" href="/manifest.webmanifest" />`.

**Listo cuando:** en DevTools → Application → Manifest aparecen el nombre, los colores y el ícono sin errores.

### Extra E — Transición suave entre páginas · rama `feat/page-transitions`

Que al pasar de una página a otra haya un fundido suave (fade in / fade out).

- **No se hace con Vue.** Vue solo vive dentro de su isla y no se entera de que cambiaste de página. Lo correcto en una web multipágina es la **View Transitions API** de CSS, que funciona entre páginas sin JavaScript:
  ```css
  @view-transition { navigation: auto; }
  ```
  Con eso el navegador ya hace un fundido. Se puede ajustar la duración con `::view-transition-old(root)` y `::view-transition-new(root)`.
- Ponlo en `global.css` y desactívalo con `prefers-reduced-motion`.
- Opencode: busca la documentación actual de `@view-transition` antes de escribirlo y explícale al estudiante por qué no se usa Vue aquí.

**Listo cuando:** al navegar entre Inicio, Servicios y Contacto en Chrome se ve un fundido suave.

### Extra F — Footer siempre abajo · rama `fix/sticky-footer`

En páginas con poco contenido (Catálogo, Contacto) el footer queda a media pantalla, con un hueco vacío debajo. El footer tiene que quedar **siempre pegado al fondo**.

- En `Layout.astro`: el `<body>` con `min-h-dvh flex flex-col` y el `<main>` con `flex-1`.

**Listo cuando:** en `/catalogo`, con la ventana bien alta, el footer toca el borde de abajo.

### Extra G — Logo y favicon provisionales · rama `feat/brand-logo`

1. Diseña un logo sencillo en SVG para la tapicería: por ejemplo, un tulipán estilizado o una aguja con hilo, con los colores de la paleta (terracota y tinta). Nada de clipart ni de un sofá genérico.
2. Úsalo en el Header (`src/assets/logo.svg`, importado como componente) y como favicon (`public/favicon.svg`).
3. Es **provisional**, hasta que el taller tenga un logo real.

**Listo cuando:** el logo se ve nítido en el Header, en el celular y en la PC, y la pestaña del navegador muestra el favicon nuevo.

### Extra H — Todos los botones de "pedir precio" con WhatsApp · rama `style/quote-buttons`

Todo botón que diga "Pedir presupuesto", "Cotizar", "Pedir precio" o "Escribir por WhatsApp" tiene que ser un `<BotonWhatsApp>` (verde, con el ícono). Busca en todo el proyecto los botones o enlaces que hacen eso con otro estilo y cámbialos.

**Listo cuando:** buscar `wa.me` y `linkWhatsApp(` solo encuentra `BotonWhatsApp.astro`, `WhatsAppFlotante.astro`, `whatsapp.ts` y el script del formulario.

### Extra I — Footer más profesional · rama `style/footer-redesign`

1. Rediseña el footer en columnas: el negocio (nombre, dirección y horario), la navegación, el contacto (WhatsApp y teléfono) y las redes. En el celular, una columna debajo de otra.
2. **Créditos más profesionales**, en una línea aparte abajo y con letra pequeña: `Diseño y desarrollo: <a>Tu Nombre / @usuario</a>`. **Los créditos salen del `.env`** (`AUTHOR_GITHUB_USER` y `AUTHOR_GITHUB_URL`), nunca escritos a mano. Revisa que tu `.env` tenga tu usuario real y no `tu-usuario`.
3. Buen contraste: el texto del footer tiene que leerse bien sobre el fondo oscuro.

**Listo cuando:** el footer se ve ordenado en el celular y en la PC, y los créditos muestran tu usuario real, sacado del `.env`.

### Extra J — Contraste de la sección de contacto · rama `style/contact-contrast`

El fondo café de la sección de contacto hace que el texto se lea mal. Ajusta los colores (fondo más oscuro o texto más claro) hasta que el contraste sea al menos **4.5:1**. Compruébalo en DevTools: inspecciona el texto y mira el "Contrast ratio" en el selector de color.

**Listo cuando:** todo el texto de esa sección marca ✓ AA en DevTools.

### Extra K — Ubicación: tarjeta y mapa · rama `feat/location-card`

1. **Rediseña la tarjeta** del negocio que acompaña al mapa: nombre, dirección, horario y teléfono, con buena jerarquía y espacio.
2. **El borde y las esquinas redondeadas del mapa** tienen que quedar por encima del mapa, no por detrás. Pon `overflow-hidden` e `isolate` en el contenedor del mapa, y el `rounded-…` en ese mismo contenedor.
3. **Ícono de ubicación con forma de pin** (Map Pin) para el marcador y en la tarjeta, del mismo estilo que los demás íconos (agrégalo a `Icono.astro`).
4. **Quita el botón "Imprimir tarjeta"** y el CSS de impresión que ya no se use.
5. **"Cómo llegar"** abre Google Maps con la ruta hasta el taller: `https://www.google.com/maps/dir/?api=1&destination=LAT,LNG` (con las coordenadas de `negocio.ts`). Que sea un botón bien visible dentro de la tarjeta, no un enlace suelto.
6. **La atribución del mapa:** el texto de OpenStreetMap **no se puede quitar**. La licencia de OSM obliga a mostrarlo, y si se quita pueden bloquear el mapa. Lo que sí se puede hacer es quitar la palabra "Leaflet" (`attributionControl` con `prefix: false`) y dejar el crédito de OSM chiquito y discreto en una esquina.

**Listo cuando:** la tarjeta se ve bien en el celular y en la PC, las esquinas del mapa están limpias, "Cómo llegar" abre Google Maps y no queda ningún rastro del botón de imprimir.

### Extra L — Estilo más bonito y menos "de IA" · rama `style/visual-polish`

Después de todo lo anterior, haz una pasada de diseño por toda la web siguiendo `docs/06-diseno.md`:
- quita los números inventados ("+10 años", "+500 muebles");
- quita las animaciones infinitas (la cinta de texto que se desliza y el latido del botón);
- varía la composición de las secciones y usa fotos grandes;
- respeta los espacios.

Hazlo por partes, con un commit por sección y capturas de antes y después en el PR.

## Tarea 7 — Buscador de servicios (primera isla de Vue) · rama `feat/service-search`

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

## Tarea 8 — Catálogo (muebles a la venta) · rama `feat/catalog`

**Aprendes:** reutilizar lo de la tarea 5 en otra colección.

1. Colección `catalogo` en `content.config.ts` (las fotos ya están en `src/assets/catalogo/` desde la Tarea 1): `titulo`, `descripcion`, `precio` (número), `moneda` (`z.enum(['CUP', 'USD', 'MLC'])`), `estado` (`z.enum(['disponible', 'reservado', 'vendido'])`), `fotos` (lista de `image()`), `medidas`, `tela`.
2. `/catalogo`: los disponibles primero. Los vendidos se muestran apagados con la etiqueta "Vendido" (sirven de muestra del trabajo).
3. `/catalogo/[slug]`: galería, precio, medidas y botón *"Me interesa"* que abre WhatsApp con el nombre del mueble y su URL en el mensaje.
4. Cada mueble con su `og:image`: así el dueño comparte el enlace en grupos de WhatsApp y sale la foto.
5. Reutiliza componentes de la tarea 5. Si copias y pegas, para y haz un componente (regla 3 y 6).

**Listo cuando:** compartir `/catalogo/<slug>` muestra la foto de ese mueble, y el mensaje de WhatsApp dice qué mueble es.

## Tarea 9 — Contacto · rama `feat/contact`

**Aprendes:** formularios accesibles, una isla Vue con shadcn-vue.

1. Mueve el mapa y el formulario que hoy están en Inicio a `/contacto`. **El formulario va solo en `/contacto`, no en Inicio**; en Inicio deja una sección corta con un botón "Contáctanos" que lleve a `/contacto`.
   - El campo de mensaje (`<textarea>`) con `rows="3"` y la clase `resize-none` (que no se pueda estirar).
2. Convierte el formulario en `src/components/islands/FormularioContacto.vue` (`client:visible`): nombre, qué mueble, qué necesita (un `select` con los servicios), reparto/municipio. Al enviar arma el texto y abre WhatsApp. **No hay servidor**: no guardes nada.
3. Usa componentes de shadcn-vue para los campos (`pnpm dlx shadcn-vue@latest add input select button label`).
4. Cada campo con su `<label>`. Errores escritos en texto, no solo en rojo.
5. Muestra también: teléfono (enlace `tel:`), horario, dirección y el enlace "Cómo llegar" a OpenStreetMap.

**Listo cuando:** llenas el formulario en el celular y se abre WhatsApp con un mensaje ordenado y legible.

## Tarea 10 — Botón de WhatsApp siempre visible · rama `feat/floating-whatsapp`

1. `src/components/layout/WhatsAppFlotante.astro` (sin Vue, no tiene estado): en el celular, una barra fija abajo; en PC, un botón redondo abajo a la derecha.
2. Se pone una vez en el `Layout`, así sale en todas las páginas.
3. En la página de un servicio o de un mueble, el mensaje menciona ese servicio o mueble (pásalo como prop desde el `Layout`).
4. Que no tape el pie de página ni el contenido (deja espacio abajo).

## Tarea 11 — Imágenes y dominio · rama `chore/images-and-domain`

1. Cambia `public/img/taller.webp` por `src/assets/galeria/tela-sobre-espuma.jpg` y `public/img/sala.webp` por una foto de `src/assets/`. Borra `public/img/`. Todas las fotos con `<Image />` de `astro:assets`, `alt` descriptivo y `width`.
2. El sitemap ya se genera solo (`@astrojs/sitemap`). Después de `pnpm build`, abre `dist/sitemap-0.xml` y comprueba que salen todas las páginas.
3. Pon el dominio real en `site` de `astro.config.mjs` (pregúntale al revisor).

## Tarea 12 — Revisión final · rama `chore/final-review`

1. Lighthouse (DevTools → Lighthouse, modo celular) en Inicio, un servicio, Catálogo y Contacto. Objetivo: 90+ en todo.
2. Pasa por [04-prohibido.md](./04-prohibido.md) y [06-diseno.md](./06-diseno.md) completos.
3. Prueba con el celular de alguien mayor: ¿encuentra un servicio y escribe por WhatsApp sin ayuda?
4. Cuando esté publicado: comparte cada tipo de página por WhatsApp y comprueba la foto y el texto.

---

## Ideas para después (solo si el revisor dice que sí)

- Galería de "antes y después" en cada servicio.
- Página por municipio ("Tapicería en Palmira") si la gente busca así.
- Varios números de WhatsApp (ventas / taller) elegidos según la página.
