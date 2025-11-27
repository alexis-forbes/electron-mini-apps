const { contextBridge, ipcRenderer } = require('electron');

/* 
  preload.js module as a bridge between the main process and the renderer process. 
  The contextBridge will then expose only the functionality needed.
*/ 
contextBridge.exposeInMainWorld('electron', {
  submitVideo: (videoPath) => {
    ipcRenderer.send('video:submit', videoPath)
  },
  // we can call this callback function anything or callback
  receiveVideoDuration: (onMetadataReceived) => {
    ipcRenderer.on('video:duration', (event, duration) => {
      onMetadataReceived(duration)
    })
  }
})