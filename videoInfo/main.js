const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("node:path");

// global variable to store the mainWindow
// hey, this main window variable exists
// when Electron boots up it will declare a variable as undefined
// then we will assign it a value, the mainWindow browser
let mainWindow;

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      // nodeIntegration true will make the renderer process have access to node - NOT recommended for production - will allow require in index.html
      nodeIntegration: false,
      contextIsolation: true,
      // preload script is a file that will run before the renderer process is loaded
      // it will make the renderer process have access to node and electron
      preload: path.join(__dirname, 'preload.js')
    }
  })

  // mainWindow.loadFile('index.html')
  mainWindow.loadURL(`file://${path.join(__dirname, 'index.html')}`);
}
/*
app.whenReady().then(() => {
  createWindow()
})
*/

app.on("ready", () => {
  createWindow()
})

ipcMain.on('video:submit', (event, data) => {
  // listens for the event from our mainWindow
  // whenever the main window emmits this event the arrow function will run
  // what we get from ffprobe is metadata
  mainWindow.webContents.send('video:duration', data)
})