const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = process.env.PORT || 5000;

// 🔐 Production safe API key
const apikey = process.env.API_KEY;

app.get("/news", async (req, res) => {
  const search = req.query.q || "india";

  try {
    if (!apikey) {
      return res.status(500).json({ error: "API Key not configured" });
    }

    const response = await fetch(
      `https://newsapi.org/v2/everything?q=${search}&apiKey=${apikey}`
    );

    if (!response.ok) {
      throw new Error(`NewsAPI returned status ${response.status}`);
    }

    const data = await response.json();

    // Only send articles array to frontend
    res.json(data.articles || []);
  } catch (error) {
    console.error("Server Error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});