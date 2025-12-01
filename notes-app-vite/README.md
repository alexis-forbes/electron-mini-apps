# notes-app-vite

An Electron application with React and TypeScript

## Recommended IDE Setup

- [VSCode](https://code.visualstudio.com/) + [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) + [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

## Project Setup

### Install

```bash
$ pnpm install
```

### Development

```bash
$ pnpm dev
```

### Build

```bash
# For windows
$ pnpm build:win

# For macOS
$ pnpm build:mac

# For Linux
$ pnpm build:linux
```

## Project Architecture

This project is an **Electron desktop app** that uses **React + Vite + TypeScript**. Electron actually runs *three* kinds of code:

- **Main process** – Node.js code that creates windows, handles menus, file system access, auto‑updates, etc.
- **Preload scripts** – small bridge files that run in the browser context but have access to some Node/Electron APIs and expose a *safe* API to the UI.
- **Renderer** – the actual UI, here a React app built with Vite, running inside the Electron window.

### Folder structure overview

- **`src/main`** : main process code (Node/Electron side).
- **`src/preload`** : preload scripts that expose a limited API to the renderer.
- **`src/renderer`** : React application (frontend) that users see.
- **`electron.vite.config.ts`** : configuration for `electron-vite`, which knows how to build:
  - the **main** bundle
  - the **preload** bundle
  - the **renderer** (React) bundle
- **`electron-builder.yml`** : configuration for packaging the app for Windows/macOS/Linux.
- **`dev-app-update.yml`** : configuration for the auto‑update server during development.

### TypeScript configuration in simple terms

There are **three** TS config files:

- **`tsconfig.json`** (root)
  - Does not compile anything itself.
  - Just *references* the other two configs: `tsconfig.node.json` and `tsconfig.web.json`.

- **`tsconfig.node.json`**
  - For **Node/Electron code**: `electron.vite.config.*`, `src/main/**/*`, `src/preload/**/*`.
  - Extends a preset from `@electron-toolkit/tsconfig` tuned for Node.
  - Sets `"composite": true` so TypeScript can do incremental builds.
  - Includes `"types": ["electron-vite/node"]` so the config and tooling have correct typings.

- **`tsconfig.web.json`**
  - For **renderer (React) code**.
  - Extends a preset for web/DOM from `@electron-toolkit/tsconfig`.
  - Enables `"jsx": "react-jsx"` (modern React JSX transform).
  - Defines an alias for imports: `@renderer/*` → `src/renderer/src/*` so you can write:
    ```ts
    import App from '@renderer/App'
    ```
    instead of long relative paths like `../../../App`.

### Vite / electron-vite configuration

In `electron.vite.config.ts`:

- **`main` and `preload`** use `externalizeDepsPlugin()`:
  - This tells the bundler to **not embed** all dependencies from `node_modules` into the bundle.
  - Instead, dependencies are kept as normal Node modules and required at runtime.
  - This is safer for Electron main/preload code and avoids issues with native/binary modules.

- **`renderer`**:
  - Uses `@vitejs/plugin-react` to build the React UI with Vite.
  - Defines the `@renderer` alias so imports are clean and consistent with TypeScript.

### How the app starts (bootstrapping flow)

1. **Install dependencies**
   ```bash
   pnpm install
   ```
   pnpm installs all dependencies, but (see the section about `onlyBuiltDependencies` below) it is careful about which native builds it runs.

2. **Start in development**
   ```bash
   pnpm dev
   ```
   This runs `electron-vite dev`, which:
   - Starts a dev server for the **renderer** (React UI).
   - Builds and watches the **main** and **preload** bundles.
   - Launches Electron so you get a live‑reloading desktop app.

   **Who does what?**
   - `electron-vite` CLI reads `electron.vite.config.ts`, starts the Vite dev server, builds main/preload in watch mode, and launches/restarts Electron.
   - **Vite** (inside electron-vite) handles bundling and serving the **renderer** React app.
   - **Electron** runs the main process code and loads the renderer from the Vite dev server, giving you the actual desktop window.

3. **Debugging with VS Code**
   - `.vscode/launch.json` has a **"Debug All"** compound configuration.
   - It starts debugging for both:
     - The **main process** (Node debug).
     - The **renderer** (Chrome debug, attached via a remote debugging port).
   - This lets you put breakpoints in both Electron code and React code.

4. **Building production bundles**
   - `pnpm build` runs TypeScript checks and `electron-vite build` to produce compiled output for main, preload and renderer.
   - `pnpm build:win` / `build:mac` / `build:linux` call `electron-builder` to package the app into an installer for each platform.

### Understanding `pnpm.onlyBuiltDependencies`

In `package.json` there is a pnpm section:

```json
"pnpm": {
  "onlyBuiltDependencies": [
    "electron",
    "esbuild"
  ]
}
```

Some dependencies run **native build steps** (for example, compiling C++ addons) during `pnpm install`. This can:

- Make installs slow.
- Fail if the developer’s machine (or CI) does not have the right build tools.

`onlyBuiltDependencies` is a **whitelist** that says:

> "During install, *only* run native build steps for these specific packages. For everything else, skip their native build steps."

In this project:

- We **allow** native builds for:
  - `electron` – it often needs some setup at install time.
  - `esbuild` – a fast bundler that ships with platform‑specific binaries.
- We **do not allow** other packages to run their own native build scripts automatically.

This makes installs:

- **More reliable** across different machines (especially Windows where toolchains can vary).
- **Faster**, because fewer heavy compile steps are executed.

If you add another dependency that truly *needs* native compilation at install time and you hit errors, you can:

1. Add it to the `onlyBuiltDependencies` array.
2. Re‑run `pnpm install`.

### Summary for new engineers

- The project is split into **main**, **preload**, and **renderer** code.
- TypeScript uses **project references** to keep Node and web typings separate.
- `electron-vite` handles building all three parts; `electron-builder` packages them into installers.
- VS Code configs in `.vscode/` give you one‑click debugging for everything.
- `pnpm.onlyBuiltDependencies` keeps installs fast and stable by limiting which packages are allowed to run heavy native builds.
