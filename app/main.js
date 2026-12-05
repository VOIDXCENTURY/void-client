const { app, BrowserWindow, ipcMain, globalShortcut, dialog } = require('electron');
const fs = require('fs');
const path = require('path');
const { Bridge } = require('./bridge');

const CONFIG_PATH = () => path.join(app.getPath('userData'), 'void-config.json');
let win = null;
let bridge = null;
let currentShortcut = null;

function readConfig() {
  try { return JSON.parse(fs.readFileSync(CONFIG_PATH(), 'utf8')); } catch { return null; }
}

function writeConfig(cfg) {
  // write-then-rename so a crash mid-write never corrupts the config
  const tmp = CONFIG_PATH() + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(cfg, null, 1));
  fs.renameSync(tmp, CONFIG_PATH());
}

function createWindow() {
  win = new BrowserWindow({
    width: 1180, height: 720, minWidth: 940, minHeight: 600,
    frame: false, transparent: true, backgroundColor: '#00000000', show: false,
    title: 'VOID Client',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  win.once('ready-to-show', () => win.show());
  // Keep the renderer cheap while hidden or minimised.
  win.on('minimize', () => win.webContents.setBackgroundThrottling(true));
}

function registerToggleShortcut(accel) {
  if (currentShortcut) globalShortcut.unregister(currentShortcut);
  currentShortcut = null;
  if (!accel) return;
  try {
    if (globalShortcut.register(accel, () => {
      if (!win) return;
      if (win.isVisible() && win.isFocused()) win.webContents.send('ui:requestHide');
      else { win.show(); win.focus(); win.webContents.send('ui:shown'); }
    })) currentShortcut = accel;
  } catch { /* invalid accelerator - ignore */ }
}

app.whenReady().then(() => {
  const cfg = readConfig();
  bridge = new Bridge(cfg?.bridge?.port || 47321);
  bridge.on('status', (s) => win?.webContents.send('bridge:status', s));
  bridge.on('message', (m) => win?.webContents.send('bridge:message', m));
  bridge.start();

  ipcMain.handle('config:load', () => readConfig());
  ipcMain.handle('config:save', (_e, c) => { writeConfig(c); return true; });
  ipcMain.on('bridge:state', (_e, state) => bridge.sendState(state));
  ipcMain.on('bridge:port', (_e, port) => bridge.setPort(port));
  ipcMain.handle('bridge:isConnected', () => bridge.connected);
  ipcMain.on('shortcut:set', (_e, accel) => registerToggleShortcut(accel));
  ipcMain.on('win:minimize', () => win?.minimize());
  ipcMain.on('win:hide', () => win?.hide());
  ipcMain.on('win:close', () => app.quit());
  ipcMain.handle('file:export', async (_e, { name, data }) => {
    const r = await dialog.showSaveDialog(win, { defaultPath: name, filters: [{ name: 'VOID config', extensions: ['json'] }] });
    if (r.canceled) return false;
    fs.writeFileSync(r.filePath, data);
    return true;
  });
  ipcMain.handle('file:import', async () => {
    const r = await dialog.showOpenDialog(win, { properties: ['openFile'], filters: [{ name: 'VOID config', extensions: ['json'] }] });
    if (r.canceled || !r.filePaths[0]) return null;
    return fs.readFileSync(r.filePaths[0], 'utf8');
  });

  createWindow();
  registerToggleShortcut(cfg?.ui?.toggleShortcut || 'CommandOrControl+Shift+V');
});

app.on('will-quit', () => { globalShortcut.unregisterAll(); bridge?.stop(); });
app.on('window-all-closed', () => app.quit());
