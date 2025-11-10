import db from "../../../lib/db";

export default function handler(req, res) {
  if (req.method === "GET") {
    db.all("SELECT * FROM shop", [], (err, rows) => {
      if (err) {
        res.status(500).json({ error: "Database error" });
        return;
      }
      res.status(200).json(rows);
    });
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
