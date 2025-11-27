const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // send videos to the mainWindow
  sendVideosAdded: (videos) => ipcRenderer.send('videos-added', videos)
});
