const { app, BrowserWindow, shell } = require('electron');
const path = require('node:path');
const { pathToFileURL, fileURLToPath } = require('node:url');

const htmlPath = path.resolve(__dirname, '..', 'gestion_commerce_standalone.html');
const htmlUrl = pathToFileURL(htmlPath).href;
let mainWindow;

function openExternalSafely(rawUrl) {
  try {
    const url = new URL(rawUrl);
    if (url.protocol === 'https:') shell.openExternal(url.href);
  } catch (_) {
    // Invalid or unsupported external URL: ignore safely.
  }
}

function isAppDocument(rawUrl) {
  try {
    const candidate = new URL(rawUrl);
    return candidate.protocol === 'file:' &&
      path.resolve(fileURLToPath(candidate)) === htmlPath;
  } catch (_) {
    return false;
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 940,
    minWidth: 360,
    minHeight: 620,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#f6f5ef',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      webviewTag: false
    }
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    openExternalSafely(url);
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, target) => {
    if (isAppDocument(target)) return;
    event.preventDefault();
    openExternalSafely(target);
  });

  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.on('closed', () => { mainWindow = null; });
  mainWindow.loadURL(htmlUrl);
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
