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
| Fotos que Astro optimiza                | `src/assets/` (prompts y nombres en `docs/08-imagenes.md`) |
| Archivos que se sirven tal cual         | `public/` (favicon, robots.txt, og.jpg)  |
| Colores, fuentes, tamaños (tokens)      | `src/styles/global.css` dentro de `@theme` |
