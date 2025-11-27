const { app, BrowserWindow, ipcMain } = require('electron');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegInstaller = require('@ffmpeg-installer/ffmpeg');
const ffprobeInstaller = require('@ffprobe-installer/ffprobe');
const path = require("node:path");

ffmpeg.setFfmpegPath(ffmpegInstaller.path);
ffmpeg.setFfprobePath(ffprobeInstaller.path);

// for maintaining a global reference to the window object 
let mainWindow;

app.on('ready', () => {
    mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
          preload: path.join(__dirname, 'preload.js'),
          nodeIntegration: true,
          backgroundThrottling: false
        }
    });
    const url = `file://${path.join(__dirname, 'src', 'index.html')}`
    mainWindow.loadURL(url);
});

// listen for the videos the mainWindow sends over after drag and drop
// in here DOM elements don't exist
ipcMain.on('videos-added', async (_event, videos) => {
  try {
    // for this to work we need newer versions of Electron, React and Redux
    const durations = await Promise.all(videos.map(video => {
      return new Promise ((resolve, reject) =>  {
        ffmpeg.ffprobe(video.path, (err, info) => {
          if (err) return reject(err); 
          resolve ({
            ...video, 
            duration: info.format.duration
          })
        })
      })
    }))
    console.log(durations);

    mainWindow.webContents.send('videos:durations', durations);
  } catch (error) {
    console.log(error);
  }
});