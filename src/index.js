

import { Command } from "commander";
import { staticScrape } from "./scraper/static.js";
import { dynamicScrape } from "./scraper/dynamic.js";
import { saveJSON, saveCSV } from "./utils/save.js";

const program = new Command();

program
  .name("scrapex")
  .description("Open-source web scraping CLI")
  .option("-u, --url <url>", "Target URL")
  .option("-s, --selector <selector>", "CSS selector")
  .option("-d, --dynamic", "Use dynamic scraping")
  .option("-f, --format <type>", "json or csv", "json");

program.parse();
const options = program.opts();

async function run() {
  if (!options.url || !options.selector) {
    console.error("❌ URL and selector required");
    process.exit(1);
  }

  const data = options.dynamic
    ? await dynamicScrape(options.url, options.selector)
    : await staticScrape(options.url, options.selector);

  options.format === "csv"
    ? saveCSV(data, "output.csv")
    : saveJSON(data, "output.json");

  console.log("✅ Scraping complete!");
}

run();
