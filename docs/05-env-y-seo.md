# 5. Variables de entorno (.env) y SEO para WhatsApp y Google

## Qué es un `.env`

Es un archivo de texto con configuración que **cambia según dónde corre la web** y que muchas veces es secreta (contraseñas, llaves de APIs). Por eso:

- `.env` → tus valores reales. **Nunca** se sube a GitHub (está en `.gitignore`).
- `.env.example` → la misma lista de variables con valores de ejemplo. **Sí** se sube, para que cualquiera sepa qué tiene que configurar.

En esta web no hay secretos, pero lo usamos para aprender. Tenemos 4 variables:

```bash
SITE_TITLE="Tapicería Tulipán"                     # título del sitio (pestaña, Google, WhatsApp)
AUTHOR_GITHUB_USER="tu-usuario"                    # créditos en el pie de página
AUTHOR_GITHUB_URL="https://github.com/tu-usuario"  # enlace de los créditos
WHATSAPP_NUMBER="5355555555"                       # solo dígitos, con el 53 delante
```

## Paso a paso: conectar el `.env` con Astro (Tarea 2 de la hoja de ruta)

Astro tiene `astro:env`, que **revisa** que las variables existan y tengan el tipo correcto. Si falta una, el build falla con un mensaje claro en vez de publicar una web rota.

### 1. Declarar las variables en `astro.config.mjs`

```js
import { defineConfig, envField } from 'astro/config';

export default defineConfig({
  site: 'https://tapiceriatulipan.com',
  env: {
    schema: {
      SITE_TITLE: envField.string({ context: 'client', access: 'public' }),
      AUTHOR_GITHUB_USER: envField.string({ context: 'client', access: 'public' }),
      AUTHOR_GITHUB_URL: envField.string({ context: 'client', access: 'public', url: true }),
      WHATSAPP_NUMBER: envField.string({ context: 'client', access: 'public' }),
    },
  },
});
```

- `context: 'client'` + `access: 'public'` = se puede usar en cualquier componente, también en las islas de Vue. Está bien porque nada de esto es secreto.
- Un secreto de verdad (una contraseña) sería `context: 'server', access: 'secret'` y **nunca** llegaría al navegador.

### 2. Reiniciar `pnpm dev`

Para el servidor (`Ctrl + C`) y vuelve a arrancarlo. Astro genera los tipos y VS Code ya te autocompleta los nombres.

### 3. Usarlas

```ts
// src/lib/whatsapp.ts
import { WHATSAPP_NUMBER } from 'astro:env/client';

export const linkWhatsApp = (mensaje: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
```

```astro
---
// src/components/layout/Footer.astro
import { AUTHOR_GITHUB_URL, AUTHOR_GITHUB_USER, SITE_TITLE } from 'astro:env/client';
---
<footer>
  <p>© {new Date().getFullYear()} {SITE_TITLE}</p>
  <p>Web hecha por <a href={AUTHOR_GITHUB_URL} target="_blank" rel="noopener">@{AUTHOR_GITHUB_USER}</a></p>
</footer>
```

### 4. Quitar los valores escritos a mano

Busca en todo el proyecto (`Ctrl + Shift + F` en VS Code) el número de WhatsApp y el nombre del sitio. Todos deben salir de `astro:env` o de `src/data/negocio.ts`. El campo `whatsapp` de `negocio.ts` se borra y la función `wa()` se reemplaza por `linkWhatsApp()`.

### Reglas del `.env`

- Si agregas una variable: en `.env`, en `.env.example` **y** en `env.schema`. Las tres.
- **NO** uses `import.meta.env.LO_QUE_SEA` suelto: usa `astro:env`, que valida.
- **NO** pongas secretos con `access: 'public'`.
- Cuando se publique la web, estas mismas variables se configuran en el panel del hosting (no se sube el `.env`).

---

## SEO: que te encuentren y que se vea bien al compartir

### Cómo funciona la vista previa de WhatsApp

Cuando alguien pega un enlace en WhatsApp, WhatsApp visita esa URL y lee unas etiquetas del `<head>` llamadas **Open Graph**:

```html
<meta property="og:title" content="Forrado de juegos de panchos en Cienfuegos | Tapicería Tulipán" />
<meta property="og:description" content="Retapizamos tu juego de sala con la tela que elijas. Presupuesto por WhatsApp el mismo día." />
<meta property="og:image" content="https://tapiceriatulipan.com/_astro/forrado.abc123.jpg" />
<meta property="og:url" content="https://tapiceriatulipan.com/servicios/forrado-de-panchos" />
<meta property="og:type" content="website" />
```

**WhatsApp no ejecuta JavaScript.** Solo lee el HTML que manda el servidor. Por eso con una SPA de Vue todas las páginas se verían igual, y con Astro cada página de servicio tiene su propia foto y su propio texto.

### Requisitos para que salga la foto en WhatsApp

1. `og:image` con **URL completa** (`https://…`), no `/img/foto.jpg`. Para eso está `site` en `astro.config.mjs`: pon el dominio real.
2. Formato **JPG o PNG**. WebP no siempre lo muestra WhatsApp.
3. Tamaño recomendado **1200 × 630 px** y que pese **menos de 300 KB**.
4. La página tiene que estar **publicada en internet**. Desde `localhost` WhatsApp no puede verla.
5. WhatsApp **guarda en caché** la vista previa. Si cambias la foto y sigue saliendo la vieja, comparte la URL con algo al final, por ejemplo `?v=2`.

### El `Layout` recibe el SEO de cada página

Cada página le pasa al `Layout` su título, descripción e imagen. Así no hay dos páginas con el mismo título.

```astro
---
// src/layouts/Layout.astro (la parte que importa)
import { getImage } from 'astro:assets';
import { SITE_TITLE } from 'astro:env/client';
import fotoPorDefecto from '../assets/sala.jpg';

interface Props {
  title: string;
  description: string;
  image?: ImageMetadata;
}
const { title, description, image = fotoPorDefecto } = Astro.props;

// JPG de 1200 px de ancho: es lo que WhatsApp muestra bien
const og = await getImage({ src: image, width: 1200, format: 'jpg', quality: 75 });
const ogImage = new URL(og.src, Astro.site);
const canonical = new URL(Astro.url.pathname, Astro.site);
---
<title>{title}</title>
<meta name="description" content={description} />
<link rel="canonical" href={canonical} />
<meta property="og:site_name" content={SITE_TITLE} />
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
<meta property="og:url" content={canonical} />
<meta property="og:image" content={ogImage} />
<meta property="og:image:type" content="image/jpeg" />
<meta name="twitter:card" content="summary_large_image" />
```

Y en la página de cada servicio:

```astro
<Layout
  title={`${servicio.data.titulo} en Cienfuegos | ${SITE_TITLE}`}
  description={servicio.data.descripcion}
  image={servicio.data.imagen}
>
```

### Cómo escribir títulos y descripciones que la gente busca

La gente no busca "soluciones de tapicería". Busca como habla:

- "forrar juego de panchos cienfuegos"
- "tapicero en cienfuegos"
- "cambiar esponja sofá"
- "fundas para muebles"
- "tapizar asientos carro"

Reglas:

- **Título** (máx. ~60 caracteres): `Qué haces + dónde | Nombre`. Ej: `Forrado de juegos de panchos en Cienfuegos | Tapicería Tulipán`.
- **Descripción** (máx. ~155 caracteres): qué ofreces + por qué elegirte + qué hacer. Ej: `Retapizamos tu juego de sala con la tela que elijas. Vamos a medir a domicilio. Presupuesto por WhatsApp el mismo día.`
- Usa las palabras de la gente: **pancho, forrar, tapizar, esponja, funda**. Ponlas en el título, en el `<h1>` y en el texto.
- Un `<h1>` por página, que diga lo mismo que el título.
- Cada servicio en **su propia URL** (`/servicios/cabeceros`). Una página por cosa que la gente busca.

### Cómo probarlo

1. `pnpm build && pnpm preview` y mira el código fuente de la página (`Ctrl + U`): deben estar todas las `og:*` con URLs completas.
2. Cuando esté publicada: pega la URL en https://www.opengraph.xyz para ver la vista previa.
3. Prueba final: mándate el enlace a ti mismo por WhatsApp.

### Lo que ya está hecho (no lo borres)

`Layout.astro` ya tiene datos estructurados (JSON-LD de negocio local y preguntas frecuentes) y metas de ubicación. Eso ayuda a salir en Google Maps y en búsquedas locales. Cuando muevas cosas, **consérvalo**.
