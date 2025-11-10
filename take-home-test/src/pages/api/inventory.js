import db from "@/lib/db";

export default function handler(req, res) {
  if (req.method === "GET") {
    // fetch inventory
    db.all("SELECT id, name, stock FROM products", (err, rows) => {
      if (err) {
        res.status(500).json({ error: "Failed to fetch inventory" });
      } else {
        res.status(200).json(rows);
      }
    });
  } else if (req.method === "POST") {
    const { id, stock } = req.body;

    db.run("UPDATE products SET stock = ? WHERE id = ?", [stock, id], function (err) {
      if (err) {
        res.status(500).json({ error: "Failed to update stock" });
      } else {
        res.status(200).json({ message: "Stock updated successfully" });
      }
    });
  } else {
    res.setHeader("Allow", ["GET", "POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
