import { chromium } from "playwright";

export async function dynamicScrape(url, selector) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForSelector(selector);

  const data = await page.$$eval(selector, els =>
    els.map(el => el.innerText)
  );

  await browser.close();
  return data;
}
export default dynamicScrape;