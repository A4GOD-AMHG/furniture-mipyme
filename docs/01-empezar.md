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

`gh` es el programa oficial de GitHub para la terminal. Con él:

- inicias sesión en GitHub una sola vez y **Git usa esa sesión** para `git push` y `git pull` (no tienes que crear llaves SSH ni escribir contraseñas);
- clonas el repo, creas Pull Requests, ves los comentarios del revisor y aceptas invitaciones, todo sin salir de la terminal.

### 3.1 Instalarlo

**Windows** (PowerShell):

```powershell
winget install --id GitHub.cli -e
```

Cierra y vuelve a abrir la terminal para que reconozca el comando.

**Ubuntu / Debian / Linux Mint** (repositorio oficial, trae la versión más nueva):

```bash
(type -p wget >/dev/null || (sudo apt update && sudo apt install wget -y)) \
  && sudo mkdir -p -m 755 /etc/apt/keyrings \
  && out=$(mktemp) && wget -nv -O"$out" https://cli.github.com/packages/githubcli-archive-keyring.gpg \
  && cat "$out" | sudo tee /etc/apt/keyrings/githubcli-archive-keyring.gpg > /dev/null \
  && sudo chmod go+r /etc/apt/keyrings/githubcli-archive-keyring.gpg \
  && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" \
     | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null \
  && sudo apt update && sudo apt install gh -y
```

**Arch / CachyOS / Manjaro:**

```bash
sudo pacman -S github-cli
```

**macOS:** `brew install gh`

Comprueba que quedó instalado:

```bash
gh --version
```

Debe salir algo como `gh version 2.x.x`. Si dice "command not found", cierra la terminal, ábrela de nuevo y vuelve a probar.

### 3.2 Iniciar sesión

```bash
gh auth login
```

Te hace unas preguntas. Muévete con las flechas y confirma con Enter:

| Pregunta                                                    | Respuesta                          |
| ----------------------------------------------------------- | ---------------------------------- |
| Where do you use GitHub?                                    | **GitHub.com**                     |
| What is your preferred protocol for Git operations?         | **HTTPS**                          |
| Authenticate Git with your GitHub credentials?              | **Yes**                            |
| How would you like to authenticate GitHub CLI?              | **Login with a web browser**       |

Te muestra un código de 8 letras (por ejemplo `ABCD-1234`). Presiona Enter, se abre el navegador, inicia sesión en GitHub si te lo pide, pega el código y dale a **Authorize**. Vuelve a la terminal: debe decir `✓ Logged in as TU-USUARIO`.

> Si el navegador no se abre solo, entra a mano a https://github.com/login/device y pega el código.

### 3.3 Conectar Git con `gh`

```bash
gh auth setup-git
```

Esto le dice a Git: "cuando necesites usuario y contraseña de GitHub, pídeselos a `gh`". Desde ahora `git push` funciona sin preguntarte nada.

### 3.4 Ajustes recomendados

```bash
gh config set git_protocol https     # siempre HTTPS (igual que en el login)
gh config set editor "code --wait"   # usa VS Code cuando gh necesite que escribas un texto largo
gh config set prompt enabled         # que pregunte lo que falte en vez de fallar
```

### 3.5 Comprobar que todo está bien

```bash
gh auth status
```

Tiene que salir algo así:

```
github.com
  ✓ Logged in to github.com account TU-USUARIO (keyring)
  - Git operations protocol: https
  - Token scopes: 'gist', 'read:org', 'repo', 'workflow'
```

Lo importante: que diga **Logged in**, el protocolo **https** y que entre los permisos esté **`repo`**.

> **NO** compartas nunca la salida de `gh auth token`, ni la pegues en un chat ni en opencode. Es tu contraseña de GitHub.

## Paso 4 — Aceptar la invitación al repo

El dueño del repo ya te invitó como colaborador. Puedes aceptar desde el correo o desde https://github.com/A4GOD-AMHG/furniture-mipyme/invitations. O desde la terminal:

```bash
# ver las invitaciones que tienes pendientes (anota el número "id")
gh api user/repository_invitations --jq '.[] | "\(.id)  \(.repository.full_name)"'

# aceptarla (cambia 12345678 por el id que te salió)
gh api -X PATCH user/repository_invitations/12345678
```

Comprueba que tienes acceso:

```bash
gh repo view A4GOD-AMHG/furniture-mipyme
```

Si ves la descripción y el README, ya eres colaborador.

> Puedes hacer push a tus ramas, pero **no** a `main` ni a `development`: están protegidas. GitHub te va a rechazar el push con un mensaje de "protected branch". Es lo esperado: todo entra por Pull Request (ver [02-flujo-git.md](./02-flujo-git.md)).

### Los comandos de `gh` que vas a usar todos los días

| Comando                                   | Para qué                                                  |
| ----------------------------------------- | --------------------------------------------------------- |
| `gh repo clone A4GOD-AMHG/furniture-mipyme` | Descargar el repo (solo la primera vez)                 |
| `gh pr create --base development --web`   | Abrir un Pull Request de tu rama hacia `development` (con la plantilla) |
| `gh pr view --web`                        | Abrir tu PR en el navegador                               |
| `gh pr view --comments`                   | Leer los comentarios del revisor                          |
| `gh pr status`                            | Ver en qué estado están tus PRs (aprobado, con cambios…) |
| `gh pr list`                              | Ver todos los PRs abiertos del repo                       |
| `gh pr checkout 12`                       | Bajarte la rama del PR número 12 para probarlo            |
| `gh repo view --web`                      | Abrir el repo en el navegador                             |
| `gh auth status`                          | Comprobar que sigues con la sesión iniciada               |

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
