const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 5000;
const apikey = "622cf9c4b7b64c3b82874080b0146c29";

app.get("/news", async (req, res) => {
  const search = req.query.q || "india";

  try {
    const response = await fetch(
      `https://newsapi.org/v2/everything?q=${search}&apiKey=${apikey}`
    );

    // Agar NewsAPI error return kare
    if (!response.ok) {
      throw new Error(`NewsAPI returned status ${response.status}`);
    }

    const data = await response.json();
    res.json(data); // frontend ko JSON bhej do
  } catch (error) {
    console.error(error); // console me exact error dekho
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));