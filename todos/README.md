# Todos App

A simple multi-window todos manager built with Electron.

## What it does
- Opens a **main window** listing current todos.
- Opens a **secondary window** for adding a new todo.
- Uses `ipcMain` / `ipcRenderer` to send `todo:add`, `todo:send`, and `todo:clear` events.
- Provides a custom **application menu** with items for Add Todo, Clear Todos, Quit, and a DevTools submenu in development.

## Tech stack
- **Electron** (`BrowserWindow`, `Menu`, `ipcMain`/`ipcRenderer`)
- HTML/CSS/JavaScript renderer code

## Development

Install dependencies:

```bash
npm install
```

Run the app:

```bash
npm start
```
