const { app, BrowserWindow, shell, protocol } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');

const APP_SCHEME = 'app';
const APP_HOST = 'mada-commerce';
const APP_URL = 'app://mada-commerce/index.html';
const htmlPath = path.resolve(__dirname, '..', 'gestion_commerce_standalone.html');
let mainWindow;

// Register a stable, secure origin so localStorage survives portable EXE extraction paths.
protocol.registerSchemesAsPrivileged([{
  scheme: APP_SCHEME,
  privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true }
}]);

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
    const url = new URL(rawUrl);
    return url.protocol === APP_SCHEME &&
      url.hostname === APP_HOST &&
      url.pathname === '/index.html';
  } catch (_) {
    return false;
  }
}

async function registerAppProtocol() {
  protocol.handle(APP_SCHEME, async (request) => {
    const url = new URL(request.url);
    if (url.hostname !== APP_HOST || url.pathname !== '/index.html' || request.method !== 'GET') {
      return new Response('Not Found', { status: 404 });
    }
    const html = await fs.readFile(htmlPath);
    return new Response(html, {
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff'
      }
    });
  });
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
  mainWindow.loadURL(APP_URL);
}

app.whenReady().then(async () => {
  await registerAppProtocol();
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
