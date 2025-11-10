import db from "../../../lib/db";

export default function handler(req, res) {
  if (req.method === "POST") {
    const { shopId, name, price } = req.body;

    if (!shopId || !name || !price) {
      return res.status(400).json({ error: "Missing fields" });
    }

    db.run(
      `INSERT INTO product (shop_id, product_name, price) VALUES (?, ?, ?)`,
      [shopId, name, price],
      function (err) {
        if (err) {
          console.error("DB Insert Error:", err);
          return res.status(500).json({ error: "Failed to add product" });
        }
        res.status(200).json({ id: this.lastID, name, price });
      }
    );
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
