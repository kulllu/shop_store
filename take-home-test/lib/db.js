import sqlite3 from "sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "database.sqlite");
const db = new sqlite3.Database(dbPath);

// Initialize tables if not exist
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS shops (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      shop_name TEXT UNIQUE
    )
  `);

  db.run(`CREATE TABLE IF NOT EXISTS product (
  product_id INTEGER PRIMARY KEY AUTOINCREMENT,
  shop_id INTEGER NOT NULL,
  product_name TEXT NOT NULL,
  price DECIMAL(10,2),
  FOREIGN KEY (shop_id) REFERENCES shop(shop_id)
)`);

db.run(`CREATE TABLE IF NOT EXISTS variant (
  variant_id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  variant_name TEXT NOT NULL,
  price REAL NOT NULL,
  FOREIGN KEY (product_id) REFERENCES product(product_id)
);
`)
;
});

export default db;
