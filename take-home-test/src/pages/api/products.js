import db from "../../../lib/db";

export default function handler(req, res) {
  const { shopId } = req.query;

  if (!shopId) {
    res.status(400).json({ error: "shopId is required" });
    return;
  }

db.all(
  "SELECT product_id, product_name, price FROM product WHERE shop_id = ?",
  [shopId],
  (err, rows) => {
    if (err) {
      res.status(500).json({ error: "Database error" });
      return;
    }

    const products = rows.map((row) => ({
      id: row.product_id,
      name: row.product_name,
      price: row.price, // 👈 include price
    }));

    res.status(200).json(products);
  }
);

}
