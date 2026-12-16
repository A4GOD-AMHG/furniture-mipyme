# 2. Cómo se trabaja con Git y GitHub

## Las ramas

```
main          ← lo que está publicado. NADIE sube directo. Solo el revisor fusiona aquí.
  └ development   ← donde se junta el trabajo terminado. Tampoco se sube directo.
       └ feat/header      ← tu rama de trabajo. Aquí sí haces commits.
       └ fix/boton-whatsapp
```

- `main` está **protegida**: GitHub rechaza cualquier `git push` directo. Solo entran Pull Requests aprobados por el revisor.
- `development` también está protegida: todo entra por Pull Request.
- Tú trabajas **siempre** en una rama propia que sale de `development`.

## El ciclo de cada tarea (apréndetelo de memoria)

### 1. Actualizar `development` y crear tu rama

```bash
git switch development
git pull
git switch -c feat/nombre-corto-de-la-tarea
```

Nombres de rama: minúsculas, guiones, sin tildes ni espacios. Empiezan por el tipo:

| Prefijo     | Cuándo                                   | Ejemplo                    |
| ----------- | ---------------------------------------- | -------------------------- |
| `feat/`     | algo nuevo                               | `feat/buscador-servicios`  |
| `fix/`      | arreglar algo roto                       | `fix/link-whatsapp`        |
| `refactor/` | reorganizar sin cambiar lo que se ve     | `refactor/partir-index`    |
| `style/`    | solo diseño/CSS                          | `style/colores-tailwind`   |
| `docs/`     | solo documentación                       | `docs/readme`              |
| `chore/`    | configuración, dependencias              | `chore/instalar-tailwind`  |

### 2. Trabajar y hacer commits pequeños

Un commit = un cambio que se explica en una frase. Haz commit cada vez que algo funciona, no al final del día.

```bash
git status                 # ¿qué archivos cambié?
git diff                   # ¿qué líneas cambié? (sal con la tecla q)
git add src/components/Header.astro    # agrega archivos concretos
git commit -m "feat(header): separar el header en su propio componente"
```

**Formato del mensaje** (se llama *Conventional Commits*):

```
tipo(dónde): qué hiciste, en minúscula y en presente
```

- ✅ `feat(servicios): agregar página de cada servicio`
- ✅ `fix(whatsapp): codificar el texto del mensaje en la URL`
- ✅ `style(hero): usar colores del tema en el botón`
- ❌ `cambios`
- ❌ `arreglos varios`
- ❌ `AMATEUR`
- ❌ `subo toda la web` (con 5000 líneas dentro)

> **NO** uses `git add .` a ciegas. Mira antes `git status`: si aparece `.env`, `dist/` o `node_modules/`, algo está mal en el `.gitignore`. Pregunta.

### 3. Subir tu rama

La primera vez:

```bash
git push -u origin feat/nombre-corto-de-la-tarea
```

Las siguientes veces, solo `git push`.

### 4. Abrir el Pull Request (PR)

Un PR es pedirle al revisor: "mira mis cambios y, si están bien, júntalos con `development`".

```bash
pnpm build                 # si falla, NO abras el PR: arréglalo primero
gh pr create --base development --fill
```

`--fill` usa tus commits como título y descripción. Después abre el PR en el navegador y completa la plantilla:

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
git branch -d feat/nombre-corto-de-la-tarea    # borra tu rama local, ya no hace falta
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
| `git push` dice "protected branch"              | Estás en `main` o `development`. Crea tu rama: `git switch -c feat/lo-que-sea` y haz push de esa |

## NO hagas esto

- **NO** hagas `git push --force`. Borra trabajo.
- **NO** hagas commits en `main` ni en `development`.
- **NO** hagas un solo commit gigante con toda la tarea. Varios commits pequeños.
- **NO** subas `.env`, `dist/`, `node_modules/` ni archivos de tu editor.
- **NO** mezcles dos tareas en el mismo PR.
- **NO** fusiones tu propio PR. Lo fusiona el revisor.
