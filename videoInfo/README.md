# VideoInfo

Simple desktop app built with Electron to inspect video files and display their duration.

## What it does
- **Loads a single main window** using `BrowserWindow`.
- Lets the renderer send a `video:submit` IPC message with video metadata.
- The main process forwards the video duration back to the renderer with `video:duration`.

## Tech stack
- **Electron** (main & renderer processes)
- **IPC (ipcMain/ipcRenderer)** for communication between windows.

## Development

Install dependencies:

```bash
npm install
```

Run the app:

```bash
npm start
```
