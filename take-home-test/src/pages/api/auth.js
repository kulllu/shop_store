export default function handler(req, res) {
  if (req.method === "POST") {
    const { username, password } = req.body;

    if (username === "admin" && password === "1234") {
      return res.status(200).json({ success: true, user: { username } });
    }
    return res.status(401).json({ success: false, error: "Invalid credentials" });
  }

  res.status(405).json({ error: "Method not allowed" });
}
