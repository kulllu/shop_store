import db from "@/lib/db";

export default function handler(req, res) {
  if (req.method === "GET") {
    db.all("SELECT * FROM orders", [], (err, rows) => {
      if (err) {
        res.status(500).json({ error: "Database error" });
        return;
      }
      res.status(200).json(rows);
    });
  } else if (req.method === "POST") {
    const { variant_id, quantity, price } = req.body;

    db.run(
      "INSERT INTO orders (variant_id, quantity, price) VALUES (?, ?, ?)",
      [variant_id, quantity, price],
      function (err) {
        if (err) {
          res.status(500).json({ error: "Database error" });
          return;
        }
        res
          .status(201)
          .json({ order_id: this.lastID, variant_id, quantity, price });
      }
    );
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
