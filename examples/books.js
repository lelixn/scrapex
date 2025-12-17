import { staticScrape } from "../src/scraper/static.js";

const data = await staticScrape(
  "https://books.toscrape.com",
  ".product_pod h3 a"
);

console.log(data);
