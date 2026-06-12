const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  readImportFile: () => ipcRenderer.invoke('read-import-file'),
  isElectron: true,
});
