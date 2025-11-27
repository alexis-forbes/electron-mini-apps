const { BrowserWindow } = require("electron");

class MainWindow extends BrowserWindow {
    constructor(url) {
      // or passing all of the options
        super({
            width: 300,
            height: 500,
            frame: false,
            resizable: false,
            show: false,
            skipTaskbar: true,
            webPreferences: {
                nodeIntegration: true // necesario para que exista require en el renderer
            }
        });
        this.loadURL(url);

        /*
        Event handler for hidings the window when the user clicks on another window
        Issue found on Windows: 
        When you click the tray icon:
        1. The main window may gain focus, then lose it very quickly.
        2. The 'blur' event fires on the window.
        3. Your blur handler calls this.hide().
        4. The tray code is trying to show() at the same time → they fight, 
        and you see “weird” behavior.
        */
        if (process.platform === 'darwin') {
          this.on('blur', () => {
            this.hide();
          });
        }
    }
}

module.exports = MainWindow;