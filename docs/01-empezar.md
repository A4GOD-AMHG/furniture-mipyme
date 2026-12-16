# 1. Preparar tu computadora (se hace una sola vez)

Sigue los pasos en orden. Copia y pega cada comando en la terminal. Si un comando da error, **no sigas**: copia el error y pregúntale a opencode o al revisor.

> En Windows usa la terminal **PowerShell**. En Linux, la terminal normal.

## Paso 1 — Instalar Git

Git guarda el historial de cambios del código.

- **Windows:** `winget install --id Git.Git -e`
- **Ubuntu/Debian:** `sudo apt install git`
- **Arch:** `sudo pacman -S git`

Comprueba: `git --version` → debe salir algo como `git version 2.x`.

Dile a Git quién eres (usa el mismo correo de tu cuenta de GitHub):

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu-correo@ejemplo.com"
git config --global init.defaultBranch main
git config --global pull.rebase false
```

> **NO** cambies de correo entre commits. Si en un PC usas un correo y en otro PC otro, GitHub cree que son dos personas.

## Paso 2 — Instalar Node.js y pnpm

Node ejecuta JavaScript fuera del navegador. pnpm instala las librerías del proyecto.

- **Windows:** `winget install OpenJS.NodeJS.LTS`
- **Ubuntu/Debian:** sigue https://nodejs.org/en/download (elige "LTS")
- **Arch:** `sudo pacman -S nodejs npm`

Después, en cualquier sistema:

```bash
npm install -g pnpm
```

Comprueba: `node -v` (22 o más) y `pnpm -v` (10 o más).

> En este proyecto **solo se usa pnpm**. **NO** uses `npm install` ni `yarn`: crean otro archivo de bloqueo y rompen las versiones.

## Paso 3 — Instalar GitHub CLI (`gh`)

`gh` te deja hacer todo lo de GitHub desde la terminal: clonar, subir, crear Pull Requests. Además le da a Git tus credenciales, así no tienes que configurar llaves SSH.

- **Windows:** `winget install --id GitHub.cli`
- **Ubuntu/Debian:** `sudo apt install gh`
- **Arch:** `sudo pacman -S github-cli`

Inicia sesión:

```bash
gh auth login
```

Responde así:

1. Where do you use GitHub? → **GitHub.com**
2. Preferred protocol → **HTTPS**
3. Authenticate Git with your GitHub credentials? → **Yes**
4. How would you like to authenticate? → **Login with a web browser** (copia el código que te da y pégalo en la página que se abre)

Después corre esto para que `git push` use tu sesión de `gh`:

```bash
gh auth setup-git
gh auth status
```

`gh auth status` debe decir `✓ Logged in to github.com account TU-USUARIO`.

## Paso 4 — Aceptar la invitación al repo

El dueño del repo te invitó como colaborador. Acepta desde el correo que te llegó o aquí: https://github.com/notifications

Comprueba que tienes acceso:

```bash
gh repo view A4GOD-AMHG/furniture-mipyme
```

## Paso 5 — Descargar el proyecto

```bash
cd ~                      # o la carpeta donde guardes tus proyectos
gh repo clone A4GOD-AMHG/furniture-mipyme
cd furniture-mipyme
git switch development    # SIEMPRE trabajas partiendo de development
pnpm install
```

## Paso 6 — Crear tu `.env`

El archivo `.env` guarda configuración que **no** se sube a GitHub (cada quien tiene el suyo). El archivo `.env.example` sí se sube y sirve de plantilla.

```bash
cp .env.example .env
```

Abre `.env` y cambia `AUTHOR_GITHUB_USER` y `AUTHOR_GITHUB_URL` por tu usuario y tu perfil de GitHub. Los otros dos valores déjalos como están hasta que el revisor te dé el número real.

Lee más sobre esto en [05-env-y-seo.md](./05-env-y-seo.md).

## Paso 7 — Arrancar la web

```bash
pnpm dev
```

Abre http://localhost:4321 en el navegador. Si ves la página de la tapicería, **todo está listo**. Para pararlo: `Ctrl + C` en la terminal.

## Paso 8 — Editor y opencode

1. Instala **VS Code** (o el editor que uses) y estas extensiones:
   - **Astro** (astro-build.astro-vscode)
   - **Vue - Official** (Vue.volar)
   - **Tailwind CSS IntelliSense** (bradlc.vscode-tailwindcss)
2. Instala opencode: https://opencode.ai (sigue las instrucciones de la página para tu sistema).
3. Abre opencode **dentro de la carpeta del proyecto** (`cd furniture-mipyme` y luego `opencode`). Así lee el archivo `AGENTS.md` y todo lo de `docs/`.
4. Tu primer mensaje a opencode puede ser: *"Lee AGENTS.md y docs/07-hoja-de-ruta.md y dime cuál es la primera tarea y cómo empezarla."*

Siguiente: [02-flujo-git.md](./02-flujo-git.md)
