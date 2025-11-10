// pages/api/price-analytics.js
import db from "../../../lib/db";

export default function handler(req, res) {
  const { shopId, productId } = req.query;

  if (!shopId) {
    return res.status(400).json({ error: "shopId is required" });
  }

  let query = `
    SELECT 
      o.price,
      AVG(o.quantity * o.price) as avgRevenue
    FROM orders o
    JOIN variant v ON o.variant_id = v.variant_id
    JOIN product p ON v.product_id = p.product_id
    WHERE p.shop_id = ?
  `;

  const params = [shopId];

  if (productId) {
    query += " AND p.product_id = ?";
    params.push(productId);
  }

  query += `
    GROUP BY o.price
    ORDER BY o.price ASC
  `;

  db.all(query, params, (err, rows) => {
    if (err) {
      console.error("DB error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(rows);
  });
}
