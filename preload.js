const { contextBridge, ipcRenderer } = require("electron");

// why is this needed ? 
//answer : 
//so we need to expose the API to the renderer process
//this is a security feature
//if we didn't do this, the renderer process could access the DOM of the main process
//and that would be a security risk
contextBridge.exposeInMainWorld("labelAPI", {
  newLabel: () => ipcRenderer.send("new-label"),
  closeLabel: () => ipcRenderer.send("close-label"),
  updateLabel: (data) => ipcRenderer.send("update-label", data),
  onRestore: (cb) => ipcRenderer.on("restore", (_e, data) => cb(data)),
});
