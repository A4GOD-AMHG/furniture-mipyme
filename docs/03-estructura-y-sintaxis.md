# 3. Estructura de carpetas, sintaxis y buenas prácticas

## Por qué Astro y no Vue solo

Con Vue "pelado" (una SPA hecha con Vite) el servidor manda un HTML **vacío** (`<div id="app"></div>`) y después el navegador descarga todo el JavaScript para pintar la página. Con Astro el HTML llega **ya hecho** y solo se manda JavaScript para las partes que lo necesitan.

| Tema                        | Vue solo (SPA)                                          | Astro + islas de Vue                                    |
| --------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| Lo que llega al navegador   | HTML vacío + todo el JS                                 | HTML completo, 0 KB de JS por defecto                   |
| Google                      | Tiene que ejecutar el JS para ver el texto               | Lee el texto directo                                    |
| WhatsApp/Facebook al compartir | **No** ejecutan JS: ven el mismo título y foto en todas las páginas | Cada página tiene su título, descripción y foto        |
| Velocidad con datos móviles | Lenta: hay que bajar y ejecutar todo el JS              | Rápida: casi solo HTML y CSS                            |
| Páginas de cada servicio    | Un router en JS                                         | Un archivo `[slug].astro` genera una página HTML por servicio |
| Interactividad              | Todo es interactivo (aunque no haga falta)               | Solo lo que marcas con `client:*`                       |

En Cuba los datos móviles son caros y lentos, y casi todos los clientes llegarán desde un enlace de WhatsApp. **Por eso Astro.** Vue lo usamos solo para la parte interactiva (el buscador de servicios, filtros, el formulario de contacto).

## ⚠️ Esto NO es una SPA

**SPA** (Single Page Application) = una sola página HTML vacía donde JavaScript cambia el contenido sin recargar. **Esta web NO es eso.** Es un sitio **multipágina**: cada sección es una página HTML real, con su propia URL, que Astro genera al hacer `pnpm build`.

| Página              | URL                            | Archivo                               |
| ------------------- | ------------------------------ | ------------------------------------- |
| Inicio              | `/`                            | `src/pages/index.astro`               |
| Servicios (lista)   | `/servicios`                   | `src/pages/servicios/index.astro`     |
| Un servicio         | `/servicios/forrado-de-panchos`| `src/pages/servicios/[slug].astro`    |
| Catálogo (lista)    | `/catalogo`                    | `src/pages/catalogo/index.astro`      |
| Un mueble en venta  | `/catalogo/sofa-esquinero-gris`| `src/pages/catalogo/[slug].astro`     |
| Contacto            | `/contacto`                    | `src/pages/contacto.astro`            |
| No encontrada       | (cualquier URL que no exista)  | `src/pages/404.astro`                 |

**URLs en español, siempre.** Los clientes buscan en español ("tapicería cienfuegos", "forrar panchos"), y Google tiene en cuenta las palabras de la URL. Así que `/servicios/forrado-de-panchos`, `/catalogo`, `/contacto`; nunca `/services`, `/shop` o `/products`. Sin tildes ni ñ en la URL (`/catalogo`, no `/catálogo`; `/diseno`, no `/diseño`), en minúsculas y con guiones.

Por eso:

- **NO** instales `vue-router`. Las rutas son los archivos de `src/pages/`.
- **NO** montes la app con `createApp(App).mount('#app')`. Eso es de una SPA.
- **NO** hagas una página `index.astro` con un `<App client:load />` que contenga toda la web.
- Para ir de una página a otra: `<a href="/contacto">`. El navegador carga la página nueva y ya.
- Cada página tiene su propio `<title>`, descripción y foto para WhatsApp.

## Estructura de carpetas (a donde tiene que llegar el proyecto)

```
furniture-mipyme/
├─ AGENTS.md                 ← reglas para opencode
├─ docs/                     ← estas guías
├─ public/                   ← se sirve tal cual: favicon, robots.txt, og-*.jpg
├─ src/
│  ├─ assets/                ← fotos que Astro optimiza (<Image />)
│  ├─ components/
│  │  ├─ layout/             ← Header.astro, Footer.astro, WhatsAppFlotante.astro
│  │  ├─ sections/           ← Hero.astro, Proceso.astro, Opiniones.astro, Faq.astro…
│  │  ├─ common/             ← piezas chicas .astro reutilizables: BotonWhatsApp.astro, Etiqueta.astro, EncabezadoSeccion.astro, TarjetaServicio.astro, Icono.astro
│  │  ├─ ui/                 ← componentes de shadcn-vue (los genera el CLI, ver abajo)
│  │  └─ islands/            ← SOLO componentes Vue interactivos: BuscadorServicios.vue, FormularioContacto.vue
│  ├─ content/
│  │  ├─ servicios/          ← un .md por servicio (forrado-de-panchos.md…)
│  │  └─ catalogo/           ← un .md por mueble en venta (sofa-esquinero-gris.md…)
│  ├─ content.config.ts      ← el "molde" (schema) de servicios y catálogo
│  ├─ data/                  ← negocio.ts, navegacion.ts, faqs.ts (datos, no HTML)
│  ├─ layouts/
│  │  └─ Layout.astro        ← <html>, <head>, SEO, Open Graph
│  ├─ lib/                   ← funciones sin HTML: whatsapp.ts, rutas.ts, servicios.ts, utils.ts (cn de shadcn)
│  ├─ pages/                 ← cada archivo = una URL
│  │  ├─ index.astro         ← /
│  │  ├─ 404.astro           ← página no encontrada
│  │  ├─ contacto.astro      ← /contacto
│  │  ├─ servicios/
│  │  │  ├─ index.astro      ← /servicios
│  │  │  └─ [slug].astro     ← /servicios/forrado-de-panchos
│  │  └─ catalogo/
│  │     ├─ index.astro      ← /catalogo
│  │     └─ [slug].astro     ← /catalogo/sofa-esquinero-gris
│  └─ styles/global.css      ← Tailwind + tokens (@theme)
├─ .env.example
└─ astro.config.mjs
```

Regla de oro: **cada cosa vive en un solo lugar.** Si cambias el teléfono, lo cambias en un sitio y se actualiza en toda la web.

## Nombres

| Qué                              | Cómo                       | Ejemplo                        |
| -------------------------------- | -------------------------- | ------------------------------ |
| Componentes `.astro` y `.vue`    | PascalCase                 | `TarjetaServicio.astro`        |
| Archivos `.ts`                   | camelCase                  | `whatsapp.ts`, `negocio.ts`    |
| Páginas y slugs (URLs)           | kebab-case, sin tildes     | `forrado-de-panchos.md`        |
| Variables y funciones            | camelCase                  | `const telefonoLimpio`         |
| Constantes de configuración      | camelCase en un objeto     | `negocio.whatsapp`             |
| Variables de entorno             | MAYÚSCULAS_CON_GUION_BAJO  | `WHATSAPP_NUMBER`              |

- **Idioma:** los datos del negocio y las URLs en **español** (`servicios`, `negocio`, `/servicios/cabeceros`). Elige un idioma por cosa y no lo mezcles: nada de `ServiceCard.astro` al lado de `TarjetaOpinion.astro`.
- Nombres que digan lo que es: `servicios`, no `data2`; `abrirMenu()`, no `handle()`; `s` y `t` solo dentro de un `.map()` de 1 línea.

## Sintaxis de Astro (lo básico)

Un archivo `.astro` tiene dos partes: arriba, entre `---`, el **código** (se ejecuta al construir la página, nunca en el navegador). Abajo, el **HTML**.

```astro
---
// src/components/common/BotonWhatsApp.astro
import { linkWhatsApp } from '../../lib/whatsapp';

interface Props {
  mensaje: string;
  texto?: string;
}
const { mensaje, texto = 'Escríbenos por WhatsApp' } = Astro.props;
---
<a
  href={linkWhatsApp(mensaje)}
  target="_blank"
  rel="noopener"
  class="inline-flex items-center gap-2 rounded-md bg-whatsapp px-5 py-3 font-semibold text-white"
>
  {texto}
</a>
```

Usarlo:

```astro
---
import BotonWhatsApp from '../components/common/BotonWhatsApp.astro';
---
<BotonWhatsApp mensaje="Hola, quiero forrar un juego de panchos." />
```

- `interface Props` dice qué datos recibe el componente. **Siempre** tipa las props.
- `{variable}` pinta un valor. `{lista.map((x) => <li>{x}</li>)}` pinta una lista.
- `<slot />` es el hueco donde va lo que pongas entre las etiquetas del componente.
- Los `<style>` dentro de un `.astro` solo afectan a ese componente. Pero preferimos Tailwind.
- Un `<script>` dentro de un `.astro` sí llega al navegador. Úsalo para cosas mínimas (abrir el menú del celular). Si necesitas estado y reactividad, usa una isla de Vue.

## Sintaxis de Vue (solo para islas)

```vue
<!-- src/components/islands/BuscadorServicios.vue -->
<script setup lang="ts">
import { computed, ref } from 'vue';

interface Servicio {
  slug: string;
  titulo: string;
  palabrasClave: string[];
}
const props = defineProps<{ servicios: Servicio[] }>();

const busqueda = ref('');
const resultados = computed(() =>
  props.servicios.filter((s) => /* … */ true),
);
</script>

<template>
  <label for="buscar">¿Qué mueble quieres arreglar?</label>
  <input id="buscar" v-model="busqueda" type="search" />
  <ul>
    <li v-for="s in resultados" :key="s.slug">
      <a :href="`/servicios/${s.slug}`">{{ s.titulo }}</a>
    </li>
  </ul>
</template>
```

Y en la página `.astro`, **tienes que decirle a Astro que la hidrate** (que mande su JS):

```astro
<BuscadorServicios client:visible servicios={listaServicios} />
```

| Directiva         | Cuándo carga el JS                         | Úsala para…                        |
| ----------------- | ------------------------------------------ | ---------------------------------- |
| (ninguna)         | Nunca: se convierte en HTML estático        | todo lo que no tiene interacción   |
| `client:visible`  | Cuando aparece en pantalla                 | buscador, galería más abajo        |
| `client:idle`     | Cuando el navegador está desocupado        | menú del celular                   |
| `client:load`     | Enseguida                                  | casi nunca                         |

Si pones un componente Vue **sin** `client:*`, se ve pero los botones no hacen nada. Es el error más común.

## Tailwind CSS 4

- Los colores, fuentes y tamaños del sitio se definen **una vez** en `src/styles/global.css`:

```css
@import "tailwindcss";

@theme {
  --color-lienzo: #fbf9f6;
  --color-tinta: #2c2420;
  --color-terracota: #a85338;
  --color-whatsapp: #1f9d55;
  --font-titulo: "Newsreader", Georgia, serif;
  --font-texto: "Plus Jakarta Sans", system-ui, sans-serif;
}
```

- Y se usan como clases: `bg-lienzo`, `text-terracota`, `font-titulo`.
- Además de los breakpoints normales de Tailwind, el sitio define tres propios en `@theme`: `nav:` (860px, menú de escritorio), `cols:` (900px, secciones a dos columnas) y `galeria:` (720px, rejilla de fotos). Se usan como `nav:flex`, `cols:grid-cols-2` o `galeria:grid-cols-4`.
- Mobile first: las clases sin prefijo son para el celular. Los prefijos `nav:`, `cols:`, `galeria:` y `md:` son para pantallas más grandes. Diseña primero para el celular, porque así entran casi todos los clientes.
- Si repites la misma lista larga de clases 3 veces, **haz un componente** (`<Etiqueta>`, `<BotonWhatsApp>`, `<EncabezadoSeccion>`) o una utilidad en `global.css` con `@utility` (`contenedor`, `seccion`, `tarjeta`…).

## shadcn-vue (componentes listos)

shadcn-vue **no es una librería que se instala entera**: es un comando que **copia** el código de un componente (botón, acordeón, diálogo…) dentro de `src/components/ui/`. El código es tuyo y lo puedes leer.

Ya está configurado: `components.json`, el alias `@/*` en `tsconfig.json`, `src/lib/utils.ts` (la función `cn`) y los colores en `global.css`. Para agregar un componente:

```bash
pnpm dlx shadcn-vue@latest add accordion
```

Reglas:

- **Agrega solo el que vas a usar**, en el PR donde lo usas. No instales 20 "por si acaso".
- Son componentes **Vue**: dentro de una página `.astro` sin `client:*` se pintan como HTML estático y **no reaccionan a clics**. Un `Accordion`, `Dialog` o `Select` va **dentro de una isla** (`src/components/islands/`) que sí lleva `client:visible`.
- Para algo que no tiene interacción (un botón que es un enlace, una tarjeta), muchas veces basta un `.astro` con clases de Tailwind. No metas Vue por un `<a>`.
- Los colores de shadcn (`bg-primary`, `text-muted-foreground`…) ya apuntan a la paleta de la tapicería. **NO** pegues el tema gris/azul por defecto de la web de shadcn.
- Para unir clases usa `cn()` de `@/lib/utils`, no arrays a mano: `:class="cn('p-4', props.class)"`.

## Buenas prácticas, en corto

1. **Un componente, una responsabilidad.** Si un archivo pasa de ~150 líneas, probablemente son dos componentes.
2. **Datos separados de la vista.** Las listas (servicios, opiniones, preguntas) van en `src/data/` o `src/content/`, no dentro del HTML.
3. **No repitas.** Si copias y pegas un bloque, hazlo componente o haz un `.map()`.
4. **Props pequeñas.** Pasa a cada componente solo lo que usa (`titulo`, `imagen`), no el objeto entero con 20 campos.
5. **Abierto a extender.** Un componente que sirve de contenedor usa `<slot />` en vez de traer secciones fijas adentro.
6. **TypeScript sin trampas.** Nada de `any` ni `as Tipo` para callar errores: arregla el tipo.
7. **HTML semántico.** `<header>`, `<nav aria-label="Principal">`, `<main>`, `<section>`, `<footer>`, un solo `<h1>` por página, títulos en orden (h1 → h2 → h3).
8. **Accesible.** Toda `<img>` con `alt` que describa la foto (o `alt=""` si es decorativa). Botones de solo ícono con `aria-label`. Texto mínimo 14px, buen contraste.
9. **Enlaces normales.** Para navegar dentro del sitio usa `<a href="/servicios">`. Astro no necesita router.
10. **Antes de cada PR:** `pnpm build` sin errores y revisa [04-prohibido.md](./04-prohibido.md).
