const path = require('path')
const url = require('url')
const { app, BrowserWindow, ipcMain } = require('electron')
const connectDB = require('./db-config/db')
const Log = require('./models/Log')

// Connect to DB
connectDB()

let mainWindow

let isDev = false

if (
	process.env.NODE_ENV !== undefined &&
	process.env.NODE_ENV === 'development'
) {
	isDev = true
}

function createMainWindow() {
	mainWindow = new BrowserWindow({
		width: 1100,
		height: 800,
		show: false,
		backgroundColor: 'white',
		icon: './assets/icons/icon.png',
		webPreferences: {
			nodeIntegration: true,
			contextIsolation: false,
		},
	})

	let indexPath

	if (isDev && process.argv.indexOf('--noDevServer') === -1) {
		indexPath = url.format({
			protocol: 'http:',
			host: 'localhost:8080',
			pathname: 'index.html',
			slashes: true,
		})
	} else {
		indexPath = url.format({
			protocol: 'file:',
			pathname: path.join(__dirname, 'dist', 'index.html'),
			slashes: true,
		})
	}

	mainWindow.loadURL(indexPath)

	// Don't show until we are ready and loaded
	mainWindow.once('ready-to-show', () => {
		mainWindow.show()
	})

	mainWindow.on('closed', () => (mainWindow = null))
}

app.on('ready', createMainWindow)

app.on('window-all-closed', () => {
	if (process.platform !== 'darwin') {
		app.quit()
	}
})

const sendLogsToRenderer = async () => {
	try {
		const logs = await Log.find().sort({ created: 1})
		mainWindow.webContents.send('logs:get', JSON.stringify(logs))
	} catch(err) {
		console.log(err)
	}
}

ipcMain.on('logs:load', sendLogsToRenderer)

ipcMain.on('logs:add', async (_event, item) => {
	try {
		await Log.create(item)
		// call sendLogsToRenderer
		// it will update the renderer by getting the new item and sending it to the renderer
		sendLogsToRenderer()
	} catch(err) {
		console.log(err)
	}
})

ipcMain.on('logs:delete', async (_event, id) => {
	try {
		await Log.findOneAndDelete({ _id: id })
		// call sendLogsToRenderer
		// it will update the renderer by getting the new item and sending it to the renderer
		sendLogsToRenderer()
	} catch(err) {
		console.log(err)
	}
})
