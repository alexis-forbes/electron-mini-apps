const { Tray, app, Menu } = require('electron');

class TimerTray extends Tray {
  constructor(iconPath, mainWindow) {
    super(iconPath); // make sure parent constructor is called with the icon path
    this.setToolTip('Tasky');
    // instance property, stores the value on the instance
    // this.mainWindow is now available in any method of 
    // TimerTray( onClick, etc.). Each TimerTray object can have its own mainWindow (that’s what “instance property” means).
    this.mainWindow = mainWindow;
    // setup click event handler
    // “When the tray icon is clicked, call this handler function.”
    // bind so this inside onClick refers to the tray instance and not a plain call to onClick
    // it would be undefined
    // this.onClick.bind(this) creates a new function where this is permanently set to your 
    // TimerTray instance, no matter how it’s later called.
    this.on('click', (_event, bounds) => {
      // any click event handler will be called with the event
      const { x, y } = bounds;

      // window height and width
      const { height, width } = this.mainWindow.getBounds();

      if (this.mainWindow.isVisible()) {
        this.mainWindow.hide();
      } else {
        const yPosition = process.platform === 'darwin' ? y : y - height;
        this.mainWindow.setBounds({
          x: x - width / 2,
          y: yPosition,
          width,
          height
        });
        this.mainWindow.show();
      }
    });
    const menuConfig = Menu.buildFromTemplate([
      {
        label: 'Quit',
        click: () => app.quit()
      }
    ]);

    this.setContextMenu(menuConfig);
    // MENÚ CONTEXTUAL (click derecho en MACOS)
    /*
    this.mainWindow.on('right-click', () => {
      const menuConfig = Menu.buildFromTemplate([
        {
          label: 'Quit',
          click: () => app.quit()
        }
      ])
      this.popUpContextMenu(menuConfig)
    })
    */
  }

  /*
  onClick(_event, bounds) {
    // any click event handler will be called with the event
    // bounds.x = distance from left of screen to the icon
    // bounds.y = distance from top of screen to the icon
    // whenever we position the window, we position the top-left of it
    const { x, y } = bounds;
    // window height and width
    const { height, width } = this.mainWindow.getBounds();
    // figure out if window is visible, then hide
    if (this.mainWindow.isVisible()) {
      this.mainWindow.hide();
    } else {
      const yPosition = process.platform === 'darwin' ? y : y - height;
      this.mainWindow.setBounds({
        x: x - width / 2,
        y: yPosition,
        width, // leave as is
        height // leave as is
      })
      this.mainWindow.show();
    }
  }
  */
}

module.exports = TimerTray;