import db from "../../../lib/db";

export default function handler(req, res) {
  if (req.method === "POST") {
    const { productId, variantName } = req.body;

    if (!productId || !variantName) {
      return res.status(400).json({ error: "Missing fields" });
    }

    db.run(
      `INSERT INTO variant (product_id, variant_name) VALUES (?, ?)`,
      [productId, variantName],
      function (err) {
        if (err) {
          console.error("Insert error:", err);
          return res.status(500).json({ error: "Failed to add variant" });
        }

        res.status(200).json({
          id: this.lastID,
          name: variantName,
        });
      }
    );
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
