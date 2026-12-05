const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('voidApi', {
  loadConfig: () => ipcRenderer.invoke('config:load'),
  saveConfig: (cfg) => ipcRenderer.invoke('config:save', cfg),
  sendState: (state) => ipcRenderer.send('bridge:state', state),
  setPort: (port) => ipcRenderer.send('bridge:port', port),
  isConnected: () => ipcRenderer.invoke('bridge:isConnected'),
  setShortcut: (accel) => ipcRenderer.send('shortcut:set', accel),
  onBridgeStatus: (fn) => ipcRenderer.on('bridge:status', (_e, s) => fn(s)),
  onBridgeMessage: (fn) => ipcRenderer.on('bridge:message', (_e, m) => fn(m)),
  onRequestHide: (fn) => ipcRenderer.on('ui:requestHide', fn),
  onShown: (fn) => ipcRenderer.on('ui:shown', fn),
  exportFile: (name, data) => ipcRenderer.invoke('file:export', { name, data }),
  importFile: () => ipcRenderer.invoke('file:import'),
  minimize: () => ipcRenderer.send('win:minimize'),
  hide: () => ipcRenderer.send('win:hide'),
  close: () => ipcRenderer.send('win:close'),
});
