import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
const PORT = 5000;

// Proxy LeakCheck
app.get("/api/leakcheck/:email", async (req, res) => {
  const { email } = req.params;
  try {
    const response = await fetch(
      `https://leakcheck.net/api/public?check=${encodeURIComponent(email)}`
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("LeakCheck error:", err);
    res.status(500).json({ error: "Failed to fetch from LeakCheck" });
  }
});

app.listen(PORT, () =>
  console.log(`✅ Backend running on http://localhost:${PORT}`)
);
