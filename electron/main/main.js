const { app, BrowserWindow } = require('electron');
const path = require('path');
const { startBackend, stopBackend } = require('./backend-mgr');

let mainWindow;

app.whenReady().then(() => {
  startBackend(); // Start Python first

  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      nodeIntegration: false, // Security: strictly false [cite: 256]
      contextIsolation: true,
    }
  });

  // Load Vite dev server in development
  mainWindow.loadURL('http://localhost:5173');
});

app.on('window-all-closed', () => {
  stopBackend(); // Kill Python when UI closes
  if (process.platform !== 'darwin') app.quit();
});