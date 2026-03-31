const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

const SAVE_FILE = path.join(app.getPath("userData"), "labels.json");
const windows = new Map();
let nextId = 1;

function loadState() {
  try {
    return JSON.parse(fs.readFileSync(SAVE_FILE, "utf-8"));
  } catch {
    return [];
  }
}

function saveState() {
  const state = [];
  for (const [id, win] of windows) {
    if (win.isDestroyed()) continue;
    const bounds = win.getBounds();
    state.push({ id, ...bounds, label: win._label || "", colorIndex: win._colorIndex ?? -1 });
  }
  fs.writeFileSync(SAVE_FILE, JSON.stringify(state, null, 2));
}

function createWindow(opts = {}) {
  const id = opts.id ?? nextId++;
  if (id >= nextId) nextId = id + 1;

  const offset = (windows.size % 8) * 30;
  const win = new BrowserWindow({
    width: opts.width || 420,
    height: 48,
    x: opts.x ?? 100 + offset,
    y: opts.y ?? 100 + offset,
    minWidth: 200,
    minHeight: 40,
    maxHeight: 48,
    alwaysOnTop: true,
    frame: false,
    transparent: true,
    hasShadow: true,
    vibrancy: "ultra-dark",
    roundedCorners: true,
    resizable: true,
    skipTaskbar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
    },
  });

  win._label = opts.label || "";
  win._colorIndex = opts.colorIndex ?? -1;

  win.loadFile("index.html");


  win.webContents.on("did-finish-load", () => {
    win.webContents.send("restore", { label: win._label, colorIndex: win._colorIndex });
  });

  windows.set(id, win);

  const debouncedSave = debounce(saveState, 300);
  win.on("moved", debouncedSave);
  win.on("resized", debouncedSave);

  win.on("closed", () => {
    windows.delete(id);
    saveState();
  });

  return win;
}

let saveTimer;
function debounce(fn, ms) {
  return () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(fn, ms);
  };
}

app.whenReady().then(() => {
  const saved = loadState();
  if (saved.length > 0) {
    saved.forEach((s) => createWindow(s));
  } else {
    createWindow();
  }

  ipcMain.on("new-label", () => {
    createWindow();
    saveState();
  });

  ipcMain.on("close-label", (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (win) win.close();
  });

  ipcMain.on("update-label", (event, data) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (win) {
      win._label = data.label;
      win._colorIndex = data.colorIndex;
      saveState();
    }
  });
});

app.on("browser-window-blur", () => {
  const focused = BrowserWindow.getFocusedWindow();
  if (!focused) {
    for (const win of windows.values()) {
      if (!win.isDestroyed()) win.setAlwaysOnTop(false);
    }
  }
});

app.on("browser-window-focus", () => {
  for (const win of windows.values()) {
    if (!win.isDestroyed()) win.setAlwaysOnTop(true);
  }
});

app.on("window-all-closed", () => {
  app.quit();
});
