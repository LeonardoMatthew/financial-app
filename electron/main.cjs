const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');

ipcMain.handle('read-import-file', () => {
  try {
    const desktop = path.join(os.homedir(), 'Desktop');
    const downloads = path.join(os.homedir(), 'Downloads');
    const importPaths = [
      path.join(desktop, 'finance-tracker-import.json'),
      path.join(desktop, 'finance-tracker-backup.json'),
    ];
    const downloadFiles = fs.readdirSync(downloads).filter((f) =>
      f.startsWith('backup_') && f.endsWith('.json')
    );
    if (downloadFiles.length > 0) {
      downloadFiles.sort().reverse();
      importPaths.push(path.join(downloads, downloadFiles[0]));
    }
    for (const filePath of importPaths) {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf-8');
        const data = JSON.parse(raw);
        if (data.expenses || data.budgets || data.settings) {
          return { success: true, data };
        }
      }
    }
    return { success: false };
  } catch {
    return { success: false };
  }
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    titleBarStyle: 'hiddenInset',
    backgroundColor: '#ffffff',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.cjs'),
    },
    icon: path.join(__dirname, '../dist/icon.png'),
  });

  const isDev = process.env.ELECTRON_DEV === '1';

  if (isDev) {
    win.loadURL('http://localhost:5173');
    win.webContents.openDevTools();
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  win.on('closed', () => app.quit());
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
