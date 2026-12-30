import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(__dirname, '../../budget.db');

const db = new Database(DB_PATH);

db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS budget (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    libelle TEXT NOT NULL,
    plafond_mensuel REAL NOT NULL,
    id_user INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS depense (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    libelle TEXT NOT NULL,
    montant REAL NOT NULL,
    date TEXT NOT NULL,
    id_budget INTEGER NOT NULL,
    FOREIGN KEY (id_budget) REFERENCES budget(id) ON DELETE CASCADE
  );
`);

export default db;