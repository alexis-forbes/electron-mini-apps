## Tasky

Tasky is a small Electron + React desktop app that lives in the **system tray** and shows a countdown timer for focused work sessions.

### What it does
- **Main window** built with React for starting/controlling a timer.
- A custom **`MainWindow`** class extending `BrowserWindow` for fine‑grained control.
- A custom **`TimerTray`** class extending `Tray` to:
  - Toggle the visibility/position of the main window when the tray icon is clicked.
  - Show a context menu with a Quit action.
  - (On macOS) optionally update the tray title with the remaining time.
- IPC (`ipcMain` / `ipcRenderer`) to update the tray icon text from the React UI.

### Tech stack
- **Electron** for the desktop shell (main & renderer processes).
- **React** (via webpack + webpack-dev-server) for the UI.
- JavaScript (ES6+ classes, arrow functions, etc.).

### Getting started

Install dependencies (using legacy peer deps for this project’s React/Electron combo):

```bash
npm install --legacy-peer-deps
```

Start the React dev server:

```bash
npm start
```

In a **separate terminal** start Electron and open the desktop app:

```bash
npm run electron
```

With both running, the tray icon will appear and the Tasky window will be served from the dev server.
