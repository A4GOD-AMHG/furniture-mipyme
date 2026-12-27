# 2. Cómo se trabaja con Git y GitHub

## Las ramas

```
main          ← lo que está publicado. NADIE sube directo. Solo el revisor fusiona aquí.
  └ development   ← donde se junta el trabajo terminado. Tampoco se sube directo.
       └ feat/header      ← tu rama de trabajo. Aquí sí haces commits.
       └ fix/whatsapp-button
```

- `main` está **protegida**: GitHub rechaza cualquier `git push` directo. Solo entran Pull Requests aprobados por el revisor.
- `development` también está protegida: todo entra por Pull Request.
- Tú trabajas **siempre** en una rama propia que sale de `development`.

## El ciclo de cada tarea (apréndetelo de memoria)

### 1. Actualizar `development` y crear tu rama

```bash
git switch development
git pull
git switch -c feat/short-task-name
```

Nombres de rama: **en inglés, obligatorio**, en minúsculas, con guiones y sin espacios. Empiezan por el tipo:

| Prefijo     | Cuándo                                   | Ejemplo                    |
| ----------- | ---------------------------------------- | -------------------------- |
| `feat/`     | algo nuevo                               | `feat/service-search`  |
| `fix/`      | arreglar algo roto                       | `fix/whatsapp-link`        |
| `refactor/` | reorganizar sin cambiar lo que se ve     | `refactor/split-home`    |
| `style/`    | solo diseño/CSS                          | `style/tailwind-colors`   |
| `docs/`     | solo documentación                       | `docs/readme`              |
| `chore/`    | configuración, dependencias              | `chore/install-tailwind`  |

### 2. Trabajar y hacer commits pequeños

Un commit = un cambio que se explica en una frase (en inglés, ver abajo). Haz commit cada vez que algo funciona, no al final del día.

```bash
git status                 # ¿qué archivos cambié?
git diff                   # ¿qué líneas cambié? (sal con la tecla q)
git add src/components/Header.astro    # agrega archivos concretos
git commit -m "refactor(header): extract header into its own component"
```

### Los mensajes de commit: en inglés y con Conventional Commits

Los commits se escriben **en inglés**. Es el idioma de casi todos los proyectos del mundo y así te acostumbras desde el principio. (El código del negocio, los textos de la web y las URLs siguen en español; solo los commits van en inglés.)

El formato se llama **Conventional Commits**:

```
type(scope): short description
```

- **type**: qué clase de cambio es (tabla de abajo).
- **scope** (opcional): qué parte tocaste, en una palabra: `header`, `services`, `catalog`, `contact`, `whatsapp`, `seo`, `deps`.
- **description**: qué hace el commit.

| type       | Cuándo se usa                                                     | Ejemplo                                                   |
| ---------- | ----------------------------------------------------------------- | --------------------------------------------------------- |
| `feat`     | Algo nuevo que el usuario ve o usa                                | `feat(services): add a page for each service`             |
| `fix`      | Arreglar algo que estaba roto                                     | `fix(whatsapp): encode message text in the link`          |
| `refactor` | Reorganizar código sin cambiar lo que se ve ni lo que hace        | `refactor(home): split index page into section components`|
| `style`    | Solo diseño o CSS, sin cambiar la lógica                          | `style(hero): use theme colors on the call-to-action`     |
| `docs`     | Solo documentación (README, `docs/`)                              | `docs(readme): add setup steps`                           |
| `chore`    | Mantenimiento: configuración, dependencias, archivos sueltos      | `chore(deps): add tailwind and vue integrations`          |
| `perf`     | Hacer la web más rápida                                           | `perf(images): serve hero photo as optimized webp`        |
| `build`    | Cambios en cómo se construye el proyecto (`astro.config.mjs`)    | `build: enable sitemap generation`                        |
| `ci`       | Automatizaciones de GitHub Actions                                | `ci: run build on pull requests`                          |
| `test`     | Agregar o arreglar pruebas                                        | `test(search): cover accent-insensitive matching`         |
| `revert`   | Deshacer un commit anterior                                       | `revert: feat(services): add a page for each service`     |

**Reglas de la descripción:**

1. **Modo imperativo**, como una orden: `add`, `fix`, `remove`, `update`, `move`, `rename`. Truco: la frase *"If applied, this commit will ___"* tiene que tener sentido.
   - ✅ `add`  ❌ `added`  ❌ `adding`  ❌ `adds`
2. **Minúscula** al empezar y **sin punto** al final.
3. **Máximo ~72 caracteres** en la primera línea.
4. **Un commit = un cambio.** Si necesitas escribir "and" para describirlo, probablemente son dos commits.
5. Di **qué** cambia, no **cómo** te sentías: nada de `final version`, `now yes`, `oops`.

**Buenos:**

- ✅ `feat(catalog): show sold items with a "sold" badge`
- ✅ `fix(nav): close mobile menu when pressing escape`
- ✅ `refactor(data): move faqs to src/data/faqs.ts`
- ✅ `chore(env): add WHATSAPP_NUMBER to env schema`
- ✅ `docs: explain how to run the project locally`

**Malos:**

- ❌ `cambios` → en español y no dice nada
- ❌ `fix` → ¿arreglaste qué?
- ❌ `Added new stuff.` → pasado, mayúscula, punto y "stuff"
- ❌ `update index.astro` → dice el archivo, no qué cambió
- ❌ `feat: add header, fix footer and change colors` → son tres commits
- ❌ `AMATEUR` / `wip` / `asdf`
- ❌ `add whole website` (con 5000 líneas dentro)

**Cuerpo del mensaje (opcional).** Si el *porqué* no es obvio, agrega un párrafo explicándolo. Deja una línea en blanco después del título:

```bash
git commit -m "fix(seo): use jpg for og:image" -m "WhatsApp does not always render webp previews, so shared links showed no photo."
```

**Cambio que rompe algo** (por ejemplo, renombrar una variable del `.env`): pon `!` después del type y explícalo:

```bash
git commit -m "chore(env)!: rename PHONE to WHATSAPP_NUMBER" -m "BREAKING CHANGE: update your .env file."
```

**Los comentarios en el PR** también van en inglés (por ejemplo: `Fixed the duplicated images, ready for review`).

**El título del PR** sigue el mismo formato: `feat(services): add service pages with whatsapp previews`.

> **NO** uses `git add .` a ciegas. Mira antes `git status`: si aparece `.env`, `dist/` o `node_modules/`, algo está mal en el `.gitignore`. Pregunta.

### 3. Subir tu rama

La primera vez:

```bash
git push -u origin feat/short-task-name
```

Las siguientes veces, solo `git push`.

### 4. Abrir el Pull Request (PR)

Un PR es pedirle al revisor: "mira mis cambios y, si están bien, júntalos con `development`".

```bash
pnpm build                 # si falla, NO abras el PR: arréglalo primero
gh pr create --base development --web
```

`--web` abre el formulario del PR en el navegador **con la plantilla ya cargada**. Escribe el título en inglés (`type: description`), llena cada parte de la plantilla y dale a **Create pull request**.

> **NO uses `--fill`:** pone tus commits como descripción y **se salta la plantilla**.

Para volver a ver el PR después:

```bash
gh pr view --web
```

### 5. Responder a la revisión

El revisor te dejará comentarios. Para verlos:

```bash
gh pr view --comments
```

Corrige en **la misma rama**, haz commit y `git push`. El PR se actualiza solo. **No** abras un PR nuevo por cada corrección.

### 6. Cuando el PR se fusiona

```bash
git switch development
git pull
git branch -d feat/short-task-name    # borra tu rama local, ya no hace falta
```

Y vuelves al paso 1 con la siguiente tarea.

## Comandos de rescate

| Me pasó…                                         | Hago…                                                    |
| ------------------------------------------------ | -------------------------------------------------------- |
| Estoy en la rama equivocada y no he hecho commit | `git stash` → `git switch rama-correcta` → `git stash pop` |
| Quiero deshacer cambios de un archivo (sin commit) | `git restore ruta/del/archivo`                         |
| Me equivoqué en el mensaje del último commit (sin push) | `git commit --amend -m "mensaje nuevo"`           |
| `development` avanzó mientras yo trabajaba       | `git switch development && git pull && git switch mi-rama && git merge development` |
| Conflicto al hacer merge                         | Abre los archivos marcados, elige qué código queda, borra las marcas `<<<<<<<` `=======` `>>>>>>>`, luego `git add` y `git commit` |
| `git push` dice "protected branch"              | Estás en `main` o `development`. Crea tu rama: `git switch -c feat/whatever` y haz push de esa |

## NO hagas esto

- **NO** hagas `git push --force`. Borra trabajo.
- **NO** hagas commits en `main` ni en `development`.
- **NO** hagas un solo commit gigante con toda la tarea. Varios commits pequeños.
- **NO** subas `.env`, `dist/`, `node_modules/` ni archivos de tu editor.
- **NO** mezcles dos tareas en el mismo PR.
- **NO** fusiones tu propio PR. Lo fusiona el revisor.
