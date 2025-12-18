import express from "express";
import cors from "cors";
import { staticScrape } from "../scraper/static.js";
import { dynamicScrape } from "../scraper/dynamic.js";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/scrape", async (req, res) => {
  const { url, selector, dynamic } = req.body;

  if (!url || !selector) {
    return res.status(400).json({
      error: "url and selector are required"
    });
  }

  try {
    const data = dynamic
      ? await dynamicScrape(url, selector)
      : await staticScrape(url, selector);

    res.json({
      success: true,
      count: data.length,
      data
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`🚀 ScrapeX API running on port ${PORT}`)
);

export default app;