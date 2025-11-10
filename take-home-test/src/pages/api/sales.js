import db from "../../../lib/db";

export default function handler(req, res) {
  const { productId } = req.query;

  const query = `
    SELECT 
      date, 
      SUM(quantity) as totalSales 
    FROM orders
    JOIN variant v ON orders.variant_id = v.variant_id
    JOIN product p ON v.product_id = p.product_id
    WHERE p.product_id = ?
    GROUP BY date
    ORDER BY date ASC
  `;

  db.all(query, [productId], (err, rows) => {
    if (err) {
      console.error(err);
      res.status(500).json({ error: "Database error" });
    } else {
      res.status(200).json(rows);
    }
  });
}
