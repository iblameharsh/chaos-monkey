const express = require("express");
const axios = require("axios");
const app = express();
const PORT = 3000;

// Simple API endpoint
app.get("/hello", (req, res) => {
  res.json({ message: "Hello from Chaos Monkey!" });
});

app.get("/test", async (req, res) => {
  const { url } = req.query; // read ?url=https://example.com
  if (!url) return res.status(400).json({ error: "URL required" });

  try {
    const start = Date.now();
    const response = await axios.get(url);
    const latency = Date.now() - start;

    res.json({
      target: url,
      status: response.status,
      latency: latency + " ms",
      success: true
    });
  } catch (error) {
    res.json({
      target: url,
      error: error.message,
      success: false
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
