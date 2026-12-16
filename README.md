# Tapicería Tulipán — web

Web multipágina (no SPA) de una tapicería en Cienfuegos, Cuba. Astro + Tailwind CSS + Vue (islas) + shadcn-vue + pnpm.

```bash
cp .env.example .env
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # antes de cada Pull Request
```

## Guías (léelas en orden)

1. [Preparar tu computadora](docs/01-empezar.md)
2. [Flujo de Git y GitHub](docs/02-flujo-git.md)
3. [Estructura, sintaxis y buenas prácticas](docs/03-estructura-y-sintaxis.md)
4. [Lo que NO se hace](docs/04-prohibido.md)
5. [Variables de entorno y SEO para WhatsApp](docs/05-env-y-seo.md)
6. [Diseño](docs/06-diseno.md)
7. [Hoja de ruta: tareas en orden](docs/07-hoja-de-ruta.md)
8. [Imágenes: prompts para ChatGPT y dónde ponerlas](docs/08-imagenes.md)

Reglas para el agente de IA: [AGENTS.md](AGENTS.md).

Ramas: `main` (publicado, protegido) ← `development` (protegido) ← `feat/…`, `fix/…`. Todo entra por Pull Request.
