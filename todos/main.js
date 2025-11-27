const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require("node:path");

let mainWindow; 
let newWindow;

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 800,
    hight: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  })

  mainWindow.loadURL(`file://${path.join(__dirname, 'main.html')}`);
  /*
   Now that we have 2 windows we want to listen when the app closes to close all windows
 */
  mainWindow.on("closed", () => {
    app.quit()
  })
  const mainMenu = Menu.buildFromTemplate(menuTemplate)
  Menu.setApplicationMenu(mainMenu)
}

app.on("ready", () => {
  createWindow()
})

function addNewWindow() {
  newWindow = new BrowserWindow({
    width: 300,
    hight: 300,
    title: 'Add New Todo!',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  })

  newWindow.loadURL(`file://${path.join(__dirname, 'newWindow.html')}`)
  newWindow.on('closed', () => newWindow = null)

  const mainMenu = Menu.buildFromTemplate(menuTemplate)
  Menu.setApplicationMenu(mainMenu)
}

ipcMain.on('todo:add', (event, data) => {
  // take the message and send back to the main window
  mainWindow.webContents.send('todo:send', data)
  /*
    time to close the window, for that clean ref after yourself
    we could simply to newWindow = null but better to add an event handler to the add window object itself
  */
  newWindow.close();
})

// each object corresponds to a dropdown 
// for macOS issues regarding first entry always being Electron, the workaround is:
/* 
  if (process.platform === "darwin") {
    menuTemplate.unshift({ label: "" });
  }
    Unshift takes an argument and adds it as the first argument to the targeted array 
    in this case the array is the menuTemplate
*/
const menuTemplate = [
  {
    label: 'File',
    submenu: [
      {
        label: 'Add Todo',
        click() {
          addNewWindow()
        },
      }, 
      {
        label: 'Clear Todos',
        click() {
          mainWindow.webContents.send('todo:clear')
        }
      },
      {
        label: 'Quit',
        accelerator: (() => {
          /*
           keyboard shortcuts accelerator: 'Ctrl+Q'
           use a ternary operator or use an immediately invoked function
           process.patform === 'darwin' ? : 
           allows us to also asign an immediately invoked function after it is transpiled by the JS interpreter
           place logic for the exact key logic based on OS
          */
          if (process.platform === 'darwin') {
            return 'Command+Q'
          } else {
            return 'Ctrl+Q'
          }
        })(),
        click() {
          app.quit()
        }
      }
    ]
  }
]

if (process.env.NODE_ENV !== 'production') {
  menuTemplate.push({
    label: 'Developer',
    submenu: [
      {
        role: 'reload', 
      },
      {
        label: 'DevTools',
        accelerator: process.platform === 'darwin' ? 'Command+Alt+I' : 'Ctrl+I',
        click(item, focusedWindow) {
          // focusedWindow is a ref to the window currently selected or highlighted by the user
          focusedWindow.toggleDevTools();
        }
      }
    ]
  })
}