import db from "../../../lib/db";

export default function handler(req, res) {
  const { shopId } = req.query;

  if (!shopId) {
    return res.status(400).json({ error: "shopId is required" });
  }

  const query = `
    SELECT s.sale_id, s.quantity, s.sale_date, p.product_name as product_name
    FROM sales s
    JOIN product p ON s.product_id = p.product_id
    WHERE s.shop_id = ?
    ORDER BY s.sale_date DESC
  `;

  db.all(query, [shopId], (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(rows);
  });
}
