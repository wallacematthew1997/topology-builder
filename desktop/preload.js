/* The only bridge between the page and Windows. Small on purpose. */
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktop', {
  kvGet: k => ipcRenderer.invoke('kv:get', k),
  kvSet: (k, v) => ipcRenderer.invoke('kv:set', k, v),
  kvDel: k => ipcRenderer.invoke('kv:del', k),
  info: () => ipcRenderer.invoke('desk:info'),
  openFolder: () => ipcRenderer.invoke('desk:openFolder'),
  getJSON: url => ipcRenderer.invoke('desk:getJSON', url),
  installUpdate: v => ipcRenderer.invoke('desk:installUpdate', v),
  savePDF: name => ipcRenderer.invoke('desk:savePDF', name),
  onFlush: fn => ipcRenderer.on('desk:flush', () => fn()),
  flushed: () => ipcRenderer.send('desk:flushed')
});
