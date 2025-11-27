const { app, ipcMain } = require("electron");
const path = require("path");
const TimerTray = require("./app/timer_tray");
const MainWindow = require("./app/mainWindow");

let mainWindow; 
let tray;

app.on("ready", () => {
    // hide icon app from dock in MACOS
    // app.dock.hide();
    const url = `file://${path.join(__dirname, 'src', 'index.html')}`
    mainWindow = new MainWindow(url);

    const iconName = process.platform === 'win32' ? 'windows-icon.png' : 'iconTemplate.png';
    const iconPath = path.join(__dirname, `./src/assets/${iconName}`)
    tray = new TimerTray(iconPath, mainWindow);
});

ipcMain.on('update-timer', (_event, timeLeft) => {
    // only works in darwin
    tray.setTitle(timeLeft);                       
})
