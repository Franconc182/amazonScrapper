import express from "express";
import axios from "axios";
import { JSDOM } from "jsdom";

const app = express();
const PORT = 3000;

app.get("/api/scrape", async (req, res) => {
  const keyword = req.query.keyword;

  if (!keyword) {
    return res
      .status(400)
      .json({ error: "The 'keyword' parameter is required." });
  }

  const url = `https://www.amazon.com/s?k=${encodeURIComponent(keyword)}`;

  try {
    const response = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36",
      },
    });

    const dom = new JSDOM(response.data);
    const document = dom.window.document;

    const items = document.querySelectorAll(
      "[data-component-type='s-search-result']"
    );
    const products = [];

    items.forEach((item) => {
      const title =
        item.querySelector("h2 span.a-text-normal")?.textContent?.trim() ||
        item.querySelector("h2 span")?.textContent?.trim() ||
        item.querySelector("span.a-size-medium")?.textContent?.trim() ||
        "Untitled";
      const rating =
        item.querySelector(".a-icon-alt")?.textContent?.trim() || "No rating";
      const reviews =
        item
          .querySelector(".a-size-base.s-underline-text")
          ?.textContent?.trim() || "0";
      const image = item.querySelector("img")?.getAttribute("src") || "";

      products.push({ title, rating, reviews, image });
    });

    res.json(products);
  } catch (error) {
    console.error("Scraping error:", error.message);
    res.status(500).json({ error: "Error retrieving data from Amazon." });
  }
});

app.get("/", (req, res) => {
  res.send("API running correctly");
});

app.listen(PORT, () => {
  console.log(`Server active on http://localhost:${PORT}`);
});
