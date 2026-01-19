// Electron main process - CommonJS
const path = require('path');
const isDev = require('electron-is-dev');
const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const fs = require('fs');
const initSqlJs = require('sql.js');

let mainWindow;
let db;
let SQL;
let dbPath;

async function initializeDatabase() {
  try {
    // Initialize sql.js
    SQL = await initSqlJs();

    const userDataPath = app.getPath('userData');
    dbPath = path.join(userDataPath, 'invoice_generator.db');

    // Load existing database or create new one
    let filebuffer;
    if (fs.existsSync(dbPath)) {
      filebuffer = fs.readFileSync(dbPath);
      db = new SQL.Database(filebuffer);
    } else {
      db = new SQL.Database();
    }

    // Create tables if they don't exist
    db.run(`
      CREATE TABLE IF NOT EXISTS key_value_store (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS invoices (
        id TEXT PRIMARY KEY,
        invoice_number TEXT NOT NULL UNIQUE,
        customer TEXT NOT NULL,
        status TEXT DEFAULT 'draft',
        amount REAL DEFAULT 0,
        date TEXT,
        template TEXT DEFAULT 'default',
        data TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE INDEX IF NOT EXISTS idx_invoices_customer ON invoices(customer);
      CREATE INDEX IF NOT EXISTS idx_invoices_status ON invoices(status);
      CREATE INDEX IF NOT EXISTS idx_invoices_created_at ON invoices(created_at);
    `);

    saveDatabase();
    console.log('Database initialized successfully at:', dbPath);
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}

function saveDatabase() {
  if (db && dbPath) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(dbPath, buffer);
  }
}
// Setup IPC handlers for key-value store operations
ipcMain.handle('db-set-item', (event, { key, value }) => {
  try {
    db.run(`
      INSERT OR REPLACE INTO key_value_store (key, value, updated_at)
      VALUES (?, ?, CURRENT_TIMESTAMP)
    `, [key, value]);
    saveDatabase();
    return true;
  } catch (error) {
    console.error('Error setting item:', error);
    return false;
  }
});

ipcMain.handle('db-get-item', (event, { key }) => {
  try {
    const stmt = db.prepare('SELECT value FROM key_value_store WHERE key = ?');
    stmt.bind([key]);
    let value = null;
    if (stmt.step()) {
      const row = stmt.getAsObject();
      value = row.value;
    }
    stmt.free();
    return value;
  } catch (error) {
    console.error('Error getting item:', error);
    return null;
  }
});

ipcMain.handle('db-remove-item', (event, { key }) => {
  try {
    db.run('DELETE FROM key_value_store WHERE key = ?', [key]);
    saveDatabase();
    return true;
  } catch (error) {
    console.error('Error removing item:', error);
    return false;
  }
});

ipcMain.handle('db-clear', (event) => {
  try {
    db.run('DELETE FROM key_value_store');
    saveDatabase();
    return true;
  } catch (error) {
    console.error('Error clearing store:', error);
    return false;
  }
});

ipcMain.handle('db-get-all-keys', (event) => {
  try {
    const stmt = db.prepare('SELECT key FROM key_value_store');
    const keys = [];
    while (stmt.step()) {
      const row = stmt.getAsObject();
      keys.push(row.key);
    }
    stmt.free();
    return keys;
  } catch (error) {
    console.error('Error getting all keys:', error);
    return [];
  }
});

// Setup IPC handlers for invoice operations
ipcMain.handle('db-create-invoice', (event, invoiceData) => {
  try {
    db.run(`
      INSERT INTO invoices (id, invoice_number, customer, status, amount, date, template, data)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      invoiceData.id,
      invoiceData.invoiceNumber,
      invoiceData.customer,
      invoiceData.status,
      invoiceData.amount,
      invoiceData.date,
      invoiceData.template,
      JSON.stringify(invoiceData)
    ]);
    saveDatabase();
    return invoiceData;
  } catch (error) {
    console.error('Error creating invoice:', error);
    return null;
  }
});

ipcMain.handle('db-get-all-invoices', (event) => {
  try {
    const stmt = db.prepare('SELECT data FROM invoices ORDER BY created_at DESC');
    const rows = [];
    while (stmt.step()) {
      const row = stmt.getAsObject();
      rows.push(JSON.parse(row.data));
    }
    stmt.free();
    return rows;
  } catch (error) {
    console.error('Error getting invoices:', error);
    return [];
  }
});

ipcMain.handle('db-get-invoice-by-id', (event, { id }) => {
  try {
    const stmt = db.prepare('SELECT data FROM invoices WHERE id = ?');
    stmt.bind([id]);
    let invoice = null;
    if (stmt.step()) {
      const row = stmt.getAsObject();
      invoice = JSON.parse(row.data);
    }
    stmt.free();
    return invoice;
  } catch (error) {
    console.error('Error getting invoice:', error);
    return null;
  }
});

ipcMain.handle('db-update-invoice', (event, { id, data }) => {
  try {
    db.run(`
      UPDATE invoices
      SET customer = ?, status = ?, amount = ?, date = ?, template = ?, data = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [
      data.customer,
      data.status,
      data.amount,
      data.date,
      data.template,
      JSON.stringify(data),
      id
    ]);
    saveDatabase();
    return data;
  } catch (error) {
    console.error('Error updating invoice:', error);
    return null;
  }
});

ipcMain.handle('db-delete-invoice', (event, { id }) => {
  try {
    db.run('DELETE FROM invoices WHERE id = ?', [id]);
    saveDatabase();
    return true;
  } catch (error) {
    console.error('Error deleting invoice:', error);
    return false;
  }
});

ipcMain.handle('db-search-invoices', (event, { query }) => {
  try {
    const searchTerm = `%${query}%`;
    const stmt = db.prepare(`
      SELECT data FROM invoices
      WHERE customer LIKE ? OR invoice_number LIKE ?
      ORDER BY created_at DESC
    `);
    stmt.bind([searchTerm, searchTerm]);
    const rows = [];
    while (stmt.step()) {
      const row = stmt.getAsObject();
      rows.push(JSON.parse(row.data));
    }
    stmt.free();
    return rows;
  } catch (error) {
    console.error('Error searching invoices:', error);
    return [];
  }
});

ipcMain.handle('db-filter-invoices', (event, filters) => {
  try {
    let query = 'SELECT data FROM invoices WHERE 1=1';
    const params = [];

    if (filters.status) {
      query += ' AND status = ?';
      params.push(filters.status);
    }

    if (filters.customer) {
      query += ' AND customer LIKE ?';
      params.push(`%${filters.customer}%`);
    }

    if (filters.dateFrom) {
      query += ' AND date >= ?';
      params.push(filters.dateFrom);
    }

    if (filters.dateTo) {
      query += ' AND date <= ?';
      params.push(filters.dateTo);
    }

    query += ' ORDER BY created_at DESC';

    const stmt = db.prepare(query);
    stmt.bind(params);
    const rows = [];
    while (stmt.step()) {
      const row = stmt.getAsObject();
      rows.push(JSON.parse(row.data));
    }
    stmt.free();
    return rows;
  } catch (error) {
    console.error('Error filtering invoices:', error);
    return [];
  }
});

ipcMain.handle('db-get-statistics', (event) => {
  try {
    const stmt = db.prepare(`
      SELECT
        COUNT(*) as totalInvoices,
        COALESCE(SUM(amount), 0) as totalAmount,
        COALESCE(SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END), 0) as paidAmount,
        COALESCE(SUM(CASE WHEN status != 'paid' THEN amount ELSE 0 END), 0) as pendingAmount
      FROM invoices
    `);

    let stats = {
      totalInvoices: 0,
      totalAmount: 0,
      paidAmount: 0,
      pendingAmount: 0,
    };
    if (stmt.step()) {
      const row = stmt.getAsObject();
      stats = {
        totalInvoices: row.totalInvoices || 0,
        totalAmount: row.totalAmount || 0,
        paidAmount: row.paidAmount || 0,
        pendingAmount: row.pendingAmount || 0,
      };
    }
    stmt.free();
    return stats;
  } catch (error) {
    console.error('Error getting statistics:', error);
    return {
      totalInvoices: 0,
      totalAmount: 0,
      paidAmount: 0,
      pendingAmount: 0,
    };
  }
});

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.cjs'),
    },
  });

  const startUrl = isDev
    ? 'http://localhost:5173'
    : `file://${path.join(__dirname, '../dist/index.html')}`;

  mainWindow.loadURL(startUrl);

  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', async () => {
  await initializeDatabase();
  createWindow();
});

app.on('window-all-closed', () => {
  if (db) {
    db.close();
  }
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// Menu
const menu = [
  {
    label: 'File',
    submenu: [
      {
        label: 'Exit',
        accelerator: 'CmdOrCtrl+Q',
        click: () => {
          app.quit();
        },
      },
    ],
  },
  {
    label: 'Edit',
    submenu: [
      { label: 'Undo', accelerator: 'CmdOrCtrl+Z', role: 'undo' },
      { label: 'Redo', accelerator: 'CmdOrCtrl+Y', role: 'redo' },
      { type: 'separator' },
      { label: 'Cut', accelerator: 'CmdOrCtrl+X', role: 'cut' },
      { label: 'Copy', accelerator: 'CmdOrCtrl+C', role: 'copy' },
      { label: 'Paste', accelerator: 'CmdOrCtrl+V', role: 'paste' },
    ],
  },
];

Menu.setApplicationMenu(Menu.buildFromTemplate(menu));
