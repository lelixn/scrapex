import cheerio from "cheerio";
import { fetchHTML } from "../utils/fetch.js";

export async function staticScrape(url, selector) {
  const html = await fetchHTML(url);
  const $ = cheerio.load(html);

  const results = [];
  $(selector).each((_, el) => {
    results.push($(el).text().trim());
  });

  return results;
}

export default staticScrape;