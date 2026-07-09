import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";

const db = new Database('ecommerce.db');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    orderId TEXT UNIQUE,
    customerName TEXT,
    email TEXT,
    phone TEXT,
    address TEXT,
    total INTEGER,
    status TEXT DEFAULT 'Processing',
    items TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  // Hostinger typically provides the port via process.env.PORT, fallback to 3000
  const PORT = process.env.PORT || 3000;

  app.use(express.json());

  // API Routes for Orders
  app.post("/api/orders", (req, res) => {
    try {
      const { customerName, email, phone, address, total, items } = req.body;
      const orderId = '#ORD-' + Math.floor(1000 + Math.random() * 9000);
      
      const stmt = db.prepare(`
        INSERT INTO orders (orderId, customerName, email, phone, address, total, items) 
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `);
      
      stmt.run(orderId, customerName, email, phone, address, total, JSON.stringify(items));
      
      res.json({ success: true, orderId });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, error: 'Failed to create order' });
    }
  });

  app.get("/api/orders", (req, res) => {
    try {
      const stmt = db.prepare('SELECT * FROM orders ORDER BY createdAt DESC');
      const orders = stmt.all();
      res.json({ success: true, orders });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Failed to fetch orders' });
    }
  });

  app.put("/api/orders/:id", (req, res) => {
    try {
      const { status } = req.body;
      const stmt = db.prepare('UPDATE orders SET status = ? WHERE id = ?');
      stmt.run(status, req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ success: false, error: 'Failed to update order' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve the dist folder
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
