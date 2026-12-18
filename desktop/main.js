/* Riser Builder for Windows.
   A thin shell around the same index.html the web app uses. What the shell adds:
   storage on disk instead of in a browser profile, a visible copy of every project
   in Documents\Riser Builder\Projects, save on close, PDF export to a file,
   and updates pulled from the published site. */
const { app, BrowserWindow, ipcMain, shell, dialog, Menu, net } = require('electron');
const path = require('path');
const fs = require('fs');

const HOME = 'https://wallacematthew1997.github.io/topology-builder/';
const BUNDLED = path.join(__dirname, 'app');

app.setName('Riser Builder');
app.setAppUserModelId('com.bridgecable.riserbuilder');
if (!app.requestSingleInstanceLock()) { app.quit(); }

const USER = app.getPath('userData');
const STORE = path.join(USER, 'store');
const UPD = path.join(USER, 'app');
const MAPFILE = path.join(USER, 'project-files.json');
let DOCS = '';

/* ---------- small helpers ---------- */
function mkdirp(d) { fs.mkdirSync(d, { recursive: true }); }
function writeAtomic(file, text) {
  mkdirp(path.dirname(file));
  const tmp = file + '.tmp';
  fs.writeFileSync(tmp, text, 'utf8');
  fs.renameSync(tmp, file);
}
function readJSON(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
}
function cmpVer(a, b) {
  const pa = String(a).split('.').map(n => parseInt(n, 10) || 0);
  const pb = String(b).split('.').map(n => parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) { if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0); }
  return 0;
}
function keyFile(k) { return path.join(STORE, Buffer.from(String(k)).toString('base64url') + '.json'); }
function safeName(s) {
  return String(s || 'Untitled project').replace(/[<>:"/\\|?*\x00-\x1F]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) || 'Untitled project';
}

/* ---------- which build of the app to load ---------- */
function bundledVersion() { return (readJSON(path.join(BUNDLED, 'version.json'), {}).version) || '0.0.0'; }
function entryFile() {
  const upd = readJSON(path.join(UPD, 'version.json'), null);
  if (upd && upd.version && cmpVer(upd.version, bundledVersion()) > 0 && fs.existsSync(path.join(UPD, 'index.html'))) {
    return path.join(UPD, 'index.html');
  }
  return path.join(BUNDLED, 'index.html');
}

/* ---------- visible project files ---------- */
/* One readable .topology.json per project, named after it, kept in step with every save. */
function mirrorProject(id, text) {
  let obj; try { obj = JSON.parse(text); } catch { return; }
  const map = readJSON(MAPFILE, {});
  const want = safeName(obj.meta && obj.meta.project);
  let name = want + '.topology.json', n = 2;
  const taken = new Set(Object.entries(map).filter(([k]) => k !== id).map(([, v]) => v.toLowerCase()));
  while (taken.has(name.toLowerCase())) name = want + ' (' + (n++) + ').topology.json';
  const old = map[id];
  writeAtomic(path.join(DOCS, name), JSON.stringify(obj, null, 2));
  if (old && old !== name) { try { fs.unlinkSync(path.join(DOCS, old)); } catch {} }
  map[id] = name;
  writeAtomic(MAPFILE, JSON.stringify(map, null, 2));
}
async function unmirrorProject(id) {
  const map = readJSON(MAPFILE, {});
  const file = map[id];
  if (!file) return;
  const full = path.join(DOCS, file);
  try { await shell.trashItem(full); } catch { try { fs.unlinkSync(full); } catch {} }
  delete map[id];
  writeAtomic(MAPFILE, JSON.stringify(map, null, 2));
}

/* ---------- storage the page uses ---------- */
ipcMain.handle('kv:get', (_e, k) => {
  const f = keyFile(k);
  if (!fs.existsSync(f)) return { found: false };
  const r = readJSON(f, null);
  return r ? { found: true, value: r.v } : { found: false };
});
ipcMain.handle('kv:set', (_e, k, v) => {
  writeAtomic(keyFile(k), JSON.stringify({ k, v }));
  if (String(k).startsWith('topo:proj:') && typeof v === 'string') {
    try { mirrorProject(String(k).slice(10), v); } catch (err) { console.error('mirror', err); }
  }
  return true;
});
ipcMain.handle('kv:del', async (_e, k) => {
  try { fs.unlinkSync(keyFile(k)); } catch {}
  if (String(k).startsWith('topo:proj:')) await unmirrorProject(String(k).slice(10));
  return true;
});

ipcMain.handle('desk:info', () => ({ version: app.getVersion(), docs: DOCS, frame: 'custom', training: true }));

/* Training decks get their own window: the same page, opened on #training. */
let trainWin = null;
ipcMain.on('win:training', () => {
  if (trainWin && !trainWin.isDestroyed()) { if (trainWin.isMinimized()) trainWin.restore(); trainWin.focus(); return; }
  trainWin = new BrowserWindow({
    width: 1360, height: 880, minWidth: 900, minHeight: 600,
    title: 'Training decks', backgroundColor: '#F5F6F8',
    icon: path.join(__dirname, 'build', 'icon.png'), autoHideMenuBar: true, show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: true }
  });
  trainWin.once('ready-to-show', () => trainWin.show());
  trainWin.loadFile(entryFile(), { hash: 'training', query: { win: '1' } });
  trainWin.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/i.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  trainWin.on('closed', () => { trainWin = null; });
});
ipcMain.on('win:min', e => { const w = BrowserWindow.fromWebContents(e.sender); if (w) w.minimize(); });
ipcMain.on('win:max', e => { const w = BrowserWindow.fromWebContents(e.sender); if (w) w.isMaximized() ? w.unmaximize() : w.maximize(); });
ipcMain.on('win:close', e => { const w = BrowserWindow.fromWebContents(e.sender); if (w) w.close(); });
ipcMain.handle('win:isMax', e => { const w = BrowserWindow.fromWebContents(e.sender); return !!(w && w.isMaximized()); });
ipcMain.handle('desk:openFolder', () => { mkdirp(DOCS); return shell.openPath(DOCS); });

ipcMain.handle('desk:getJSON', async (_e, url) => {
  const r = await net.fetch(url, { cache: 'no-store' });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
});

/* Pull the published page, keep it beside the installed one, and switch over. */
ipcMain.handle('desk:installUpdate', async (e, version) => {
  try {
    const t = Date.now();
    const [h, v] = await Promise.all([
      net.fetch(HOME + 'index.html?t=' + t, { cache: 'no-store' }),
      net.fetch(HOME + 'version.json?t=' + t, { cache: 'no-store' })
    ]);
    if (!h.ok || !v.ok) throw new Error('The download did not come through.');
    const html = await h.text();
    const ver = await v.json();
    if (!/const APP_VERSION='/.test(html)) throw new Error('The download was not the app.');
    mkdirp(UPD);
    writeAtomic(path.join(UPD, 'index.html'), html);
    writeAtomic(path.join(UPD, 'version.json'), JSON.stringify(ver, null, 2));
    const w = BrowserWindow.fromWebContents(e.sender);
    setTimeout(() => w && w.loadFile(entryFile()), 300);
    return { ok: true, version: ver.version || version };
  } catch (err) {
    return { error: String(err && err.message || err) };
  }
});

/* Print the sheets the page has laid out straight to a PDF file. */
ipcMain.handle('desk:savePDF', async (e, name) => {
  const w = BrowserWindow.fromWebContents(e.sender);
  const pick = await dialog.showSaveDialog(w, {
    title: 'Export PDF',
    defaultPath: path.join(app.getPath('documents'), name || 'riser.pdf'),
    filters: [{ name: 'PDF', extensions: ['pdf'] }]
  });
  if (pick.canceled || !pick.filePath) return { saved: false };
  try {
    const pdf = await e.sender.printToPDF({ printBackground: true, preferCSSPageSize: true });
    fs.writeFileSync(pick.filePath, pdf);
    shell.openPath(pick.filePath);
    return { saved: true, path: pick.filePath };
  } catch (err) {
    return { error: String(err && err.message || err) };
  }
});

/* ---------- window ---------- */
let win = null, quitting = false;
function createWindow() {
  const st = readJSON(path.join(USER, 'window.json'), { width: 1440, height: 900 });
  win = new BrowserWindow({
    width: st.width || 1440, height: st.height || 900, x: st.x, y: st.y,
    minWidth: 980, minHeight: 620,
    title: 'Riser Builder',
    backgroundColor: '#F5F6F8',
    icon: path.join(__dirname, 'build', 'icon.png'),
    show: false,
    autoHideMenuBar: true,
    /* No Windows frame: the page draws its own title bar with minimize,
       maximize and close, so it looks the same on every PC. */
    frame: false,
    thickFrame: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: true
    }
  });
  if (st.maximized) win.maximize();
  const sendMax = () => { if (win && !win.isDestroyed()) win.webContents.send('win:max', win.isMaximized()); };
  win.on('maximize', sendMax); win.on('unmaximize', sendMax);
  win.once('ready-to-show', () => win.show());
  win.loadFile(entryFile());

  /* Links that open a new window go to the real browser. */
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (ev, url) => {
    if (/^https?:/i.test(url)) { ev.preventDefault(); shell.openExternal(url); }
  });

  /* Closing asks the page to save first, and waits a few seconds at most. */
  win.on('close', ev => {
    try {
      const b = win.getNormalBounds();
      writeAtomic(path.join(USER, 'window.json'), JSON.stringify({ ...b, maximized: win.isMaximized() }));
    } catch {}
    if (quitting) return;
    ev.preventDefault();
    win.webContents.send('desk:flush');
    setTimeout(() => { quitting = true; if (win && !win.isDestroyed()) win.close(); }, 4000);
  });
  win.on('closed', () => { win = null; if (trainWin && !trainWin.isDestroyed()) trainWin.destroy(); });
}
ipcMain.on('desk:flushed', () => { quitting = true; if (win && !win.isDestroyed()) win.close(); });

app.on('second-instance', () => {
  if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
});

app.whenReady().then(() => {
  DOCS = path.join(app.getPath('documents'), 'Riser Builder', 'Projects');
  mkdirp(STORE); mkdirp(DOCS);
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'View', submenu: [
      { role: 'reload' }, { role: 'toggleDevTools' }, { type: 'separator' },
      { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }, { type: 'separator' },
      { role: 'togglefullscreen' }
    ]},
    { role: 'editMenu' }
  ]));
  createWindow();
});
app.on('window-all-closed', () => app.quit());
app.on('before-quit', () => { if (trainWin && !trainWin.isDestroyed()) trainWin.destroy(); });
