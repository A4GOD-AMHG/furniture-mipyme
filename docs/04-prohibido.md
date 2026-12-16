# 4. Lo que NO se hace

Revisa esta lista antes de cada Pull Request. Cada regla trae el ejemplo malo (❌) y el bueno (✅). Opencode: si el estudiante te pide algo de esta lista, dile el número de la regla y propón la forma correcta.

## Componentes y organización

### 1. NO metas una página entera en un solo archivo

Un archivo con el hero, seis secciones, siete listas de datos y un dibujo es imposible de mantener. Cada cambio rompe otra cosa. (Principio de **responsabilidad única**: cada pieza hace una sola cosa.)

```astro
❌ <!-- index.astro, 700 líneas -->
---
const servicios = [...]; const opiniones = [...]; const faqs = [...];
---
<section>hero…</section><section>servicios…</section> …6 secciones más
```

```astro
✅ <!-- index.astro -->
<Layout {...seo}>
  <Hero />
  <ServiciosDestacados />
  <Proceso />
  <Opiniones />
  <Faq />
</Layout>
```

### 2. NO escribas los textos largos dentro de los componentes

Los datos (servicios, opiniones, preguntas, horarios) van separados del HTML. Así se cambian sin tocar el diseño.

```ts
❌ // dentro de Servicios.astro
const servicios = [{ titulo: 'Forrado', texto: 'párrafo larguísimo…' }, …];
```

```ts
✅ // src/content/servicios/forrado-de-panchos.md + content.config.ts
import { getCollection } from 'astro:content';
const servicios = await getCollection('servicios');
```

### 3. NO crees páginas copiadas que solo cambian los datos

Si tienes `cabeceros.astro`, `sillas.astro` y `autos.astro` con el mismo HTML, cuando cambies el diseño tendrás que cambiarlo en todos.

```
❌ pages/cabeceros.astro  pages/sillas.astro  pages/autos.astro   ← mismo código
✅ pages/servicios/[slug].astro   ← una sola, con getStaticPaths() sobre la colección
```

### 4. NO definas el mismo menú en varios sitios

```ts
❌ // Header.astro
const links = [{ href: '/servicios', texto: 'Servicios' }, …];
// Footer.astro
const links = [{ href: '/servicios', texto: 'Nuestros servicios' }, …];
```

```ts
✅ // src/data/navegacion.ts
export const navegacion = [{ href: '/servicios', texto: 'Servicios' }, …];
// Header y Footer importan `navegacion`
```

### 5. NO copies el mismo dato en dos lugares

Nombre del negocio, teléfono, WhatsApp, color de cada servicio, número de pasos… se escriben **una vez**. Si están en dos sitios, un día alguien cambia uno y el otro queda viejo.

```astro
❌ <span>TAPICERÍA TULIPÁN</span>     <!-- header -->
❌ <p>Tapiceria Tulipan</p>           <!-- footer, ya no coinciden -->
```

```astro
✅ ---
import { SITE_TITLE } from 'astro:env/client';
---
<span>{SITE_TITLE}</span>
```

### 6. NO repitas HTML a mano: usa un `.map()` o un componente

```astro
❌ <div class="card">…Sofá…</div>
❌ <div class="card">…Sillas…</div>
❌ <div class="card">…Cabeceros…</div>
```

```astro
✅ {servicios.map((s) => <TarjetaServicio titulo={s.data.titulo} slug={s.id} />)}
```

### 7. NO le pases a un componente un objeto gigante si solo usa dos campos

(Principio de **segregación de interfaces**.) Así el componente es fácil de entender y de reutilizar.

```astro
❌ <TarjetaServicio servicio={servicio} />   <!-- adentro lee servicio.data.x.y.z -->
✅ <TarjetaServicio titulo={servicio.data.titulo} imagen={servicio.data.imagen} slug={servicio.id} />
```

### 8. NO hagas componentes cerrados con secciones fijas adentro

(Principio **abierto/cerrado**.) Un contenedor que trae sus títulos escritos adentro obliga a editarlo cada vez que una página necesita algo distinto. Usa `<slot />`.

```astro
❌ <section><h2>Cómo trabajamos</h2><h2>Precios</h2></section>   <!-- fijo para siempre -->
✅ <Seccion titulo="Cómo trabajamos"><slot /></Seccion>
```

### 9. NO declares dos tipos con la misma forma

```ts
❌ interface Paso { titulo: string; texto: string }
❌ interface Regla { titulo: string; texto: string }
✅ interface TituloTexto { titulo: string; texto: string }
```

### 10. NO mezcles todo en una carpeta plana

```
❌ components/Header.astro, components/PaginaServicio.astro, views/… (textos + HTML)
✅ components/layout/, components/sections/, components/ui/, components/islands/, content/, data/
```

Mira el árbol completo en [03-estructura-y-sintaxis.md](./03-estructura-y-sintaxis.md).

## TypeScript y nombres

### 11. NO uses `as` ni `any` para callar a TypeScript

```ts
❌ const titulo = props.titulo as string;
❌ function armar(datos: any) { … }
✅ interface Props { titulo: string }
✅ function armar(datos: Servicio) { … }
```

### 12. NO mezcles idiomas en los nombres

```ts
❌ ServiceCard.astro sirve /servicios, TarjetaOpinion.astro, const items = …
✅ TarjetaServicio.astro, TarjetaOpinion.astro, const servicios = …
```

### 13. NO uses números mágicos que hay que mantener iguales a mano

Si el alto del header es 72px y en otro archivo hay un `scroll-margin: 72px`, cuando cambies uno el otro se rompe sin avisar.

```css
❌ .header { height: 72px }   /* y en otro lado: */   section { scroll-margin-top: 72px }
✅ @theme { --spacing-header: 4.5rem; }   → h-header  y  scroll-mt-header
```

## Estilos (Tailwind)

### 14. NO escribas colores hex sueltos en las clases

```astro
❌ <div class="bg-[#2c2420] text-[#a85338]">
✅ <div class="bg-tinta text-terracota">     <!-- definidos en @theme -->
```

### 15. NO llenes el HTML de `style="…"` o `:style` para el color

```vue
❌ <span :style="{ color: acento }" />  <div :style="{ borderColor: acento + '66' }" />
✅ <div :style="{ '--acento': acento }">
     <span class="text-(--acento) border-(--acento)/40" />
   </div>
```

### 16. NO inventes transparencias pegando letras al color

```ts
❌ const suave = `${color}1f`;   // ¿12%? nadie lo sabe, y se rompe con colores de 3 dígitos
✅ class="bg-terracota/10"       // o en CSS: color-mix(in oklab, var(--acento) 12%, transparent)
```

### 17. NO repitas la misma tira de 10 clases

```astro
❌ <p class="text-xs font-bold uppercase tracking-widest text-tinta-suave">A</p>
❌ <p class="text-xs font-bold uppercase tracking-widest text-tinta-suave">B</p>
✅ <Etiqueta>A</Etiqueta>   <!-- o @utility etiqueta { … } en global.css -->
```

### 18. NO uses valores arbitrarios para todo

`text-[0.6rem]`, `tracking-[0.24em]`, `bg-white/[0.06]` repartidos por toda la web = cada pantalla se ve un poco distinta. Si lo necesitas más de una vez, agrégalo a `@theme`.

### 19. NO pongas texto ilegible

Nada de letras de 8-10 px ni gris claro sobre fondo claro. Mínimo 14px (`text-sm`) para texto real, y buen contraste. Muchos clientes son personas mayores mirando desde un celular.

```astro
❌ <span class="text-[0.5rem] text-gray-300">
✅ <span class="text-sm text-tinta-suave">
```

## Rendimiento

### 20. NO uses JavaScript donde basta HTML

```astro
❌ <Header client:load />  <Footer client:load />   <!-- no tienen nada interactivo -->
✅ <Header />  <Footer />  <BuscadorServicios client:visible />   <!-- solo lo interactivo -->
```

Un componente sin estado, sin eventos y sin `v-model` **es un `.astro`**, no un `.vue`.

### 21. NO cargues fuentes de más

Cada peso de fuente es un archivo que se descarga. Usa máximo 2 familias y 2-3 pesos.

```html
❌ family=A:wght@300;400;500;600;700;800&family=B:wght@300;400;500;600;700
✅ family=A:wght@400;600&family=B:wght@400;500
```

### 22. NO pongas animaciones infinitas ni fondos borrosos gigantes

`animate-pulse` en todo, manchas con `blur-[110px]`, `background-attachment: fixed`: hacen que el celular vaya lento al hacer scroll y se gaste la batería. Animaciones cortas y solo al pasar el mouse o al aparecer. Respeta `prefers-reduced-motion`.

### 23. NO subas fotos sin optimizar

```astro
❌ <img src="/foto-del-celular.jpg">                <!-- 4 MB -->
✅ ---
   import { Image } from 'astro:assets';
   import sala from '../assets/sala.jpg';
   ---
   <Image src={sala} alt="Juego de panchos forrado en chenille gris" width={800} />
```

### 24. NO instales librerías que no usas

Antes de `pnpm add algo`, pregúntate si lo puedes hacer con lo que ya hay. Si instalaste algo y ya no lo usas: `pnpm remove algo`.

### 25. NO actives herramientas de desarrollo en la versión publicada

Plugins de depuración, `console.log`, datos de prueba: solo en desarrollo.

## SEO y accesibilidad

### 26. NO dejes todas las páginas con el mismo título y descripción

Cada página pasa su propio `title`, `description` e `image` al `Layout`. Si todas dicen lo mismo, Google no sabe cuál mostrar y WhatsApp enseña la misma foto para todo. Ver [05-env-y-seo.md](./05-env-y-seo.md).

### 27. NO hagas menús que solo abren con `:hover`

En el celular no hay hover. Usa un `<button>` con `aria-expanded` y `aria-controls`, o un `<details><summary>`. Que cierre con la tecla Esc.

### 28. NO dejes varios `<nav>` sin nombre ni te olvides del "saltar al contenido"

```html
❌ <nav>…</nav> <nav>…</nav>
✅ <a href="#contenido" class="sr-only focus:not-sr-only">Saltar al contenido</a>
✅ <nav aria-label="Principal">…</nav>  <nav aria-label="Pie de página">…</nav>
```

### 29. NO mezcles formas de enlazar

Dentro del sitio siempre `<a href="/servicios">` o `<a href="/#preguntas">`. Nada de routers ni `window.location` para navegar.

## Git

### 30. NO hagas commits en español, que no dicen nada o con toda la web

Ver [02-flujo-git.md](./02-flujo-git.md).

```bash
❌ git commit -m "cambios"               # en español y no dice nada
❌ git commit -m "Added stuff."          # pasado, mayúscula, punto, vago
❌ git commit -am "add whole website"    # +6000 líneas en un commit
✅ git commit -m "feat(services): add a page for each service"
```

Y siempre el **mismo** `user.email` en todos tus PCs.

## Diseño

### 31. NO hagas una web que "parece hecha por IA"

Lee [06-diseno.md](./06-diseno.md). Resumen: nada de degradados morados, emojis como íconos, tarjetas idénticas con brillo, frases tipo "Transforma tu espacio ✨" ni fotos de stock.
