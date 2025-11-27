const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld('electron', {
  sendEnteredValue: (value) => {
   ipcRenderer.send('todo:add', value)
  },
  receivedValue: (onTodoReceived) => {
    ipcRenderer.on('todo:send', (_event, data) => {
      onTodoReceived(data)
    })
  },
  clearTodos: (onTodoCleared) => {
    ipcRenderer.on('todo:clear', (_event) => {
      onTodoCleared()
    })
  }
})