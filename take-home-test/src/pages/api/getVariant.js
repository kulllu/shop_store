import db from "../../../lib/db";

export default function handler(req, res) {
  const { productId } = req.query;

  if (!productId) {
    return res.status(400).json({ error: "productId is required" });
  }

  db.all(
    "SELECT variant_id, variant_name, price FROM variant WHERE product_id = ?",
    [productId],
    (err, rows) => {
      if (err) {
        console.error("DB error:", err);
        return res.status(500).json({ error: "Database error" });
      }

      res.status(200).json(
        rows.map((row) => ({
          id: row.variant_id,
          name: row.variant_name,
          price: row.price,
        }))
      );
    }
  );
}
