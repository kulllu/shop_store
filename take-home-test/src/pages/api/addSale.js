import db from "../../../lib/db";

export default function handler(req, res) {
  if (req.method === "POST") {
    const { shopId, productId, quantity } = req.body;

    if (!shopId || !productId || !quantity) {
      return res.status(400).json({ error: "Missing fields" });
    }

    db.run(
      `INSERT INTO sales (shop_id, product_id, quantity) VALUES (?, ?, ?)`,
      [shopId, productId, quantity],
      function (err) {
        if (err) {
          console.error("DB Insert Error:", err);
          return res.status(500).json({ error: "Failed to add sale" });
        }
        res.status(200).json({ id: this.lastID, shopId, productId, quantity });
      }
    );
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
