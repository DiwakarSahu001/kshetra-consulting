import { chromium } from "playwright";

const targets = [
  ["Tiffin", "https://tiffin.bdo.in/"],
  ["Indian School of Public Policy", "https://www.ispp.org.in/"],
  ["Observer Research Foundation", "https://www.orfonline.org/"],
  ["Indus Action", "https://indusaction.org/the-what-how-of-our-work/"],
];
const browser = await chromium.launch({ headless: true });
const results = [];
for (const [name, url] of targets) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultNavigationTimeout(45000);
  const result = { name, requestedUrl: url, finalUrl: null, status: "pending", httpStatus: null, title: "", headings: [], text: "", error: null };
  try {
    const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    result.finalUrl = page.url();
    result.httpStatus = response?.status() ?? null;
    await page.waitForTimeout(2500);
    result.title = await page.title();
    result.headings = await page.locator("h1,h2,h3").allInnerTexts().catch(() => []);
    result.text = (await page.locator("body").innerText({ timeout: 15000 }).catch(() => "")).replace(/\n{3,}/g, "\n\n").trim().slice(0, 14000);
    result.status = result.text.length >= 120 && (!result.httpStatus || result.httpStatus < 400) ? "read" : "pending";
  } catch (error) {
    result.error = String(error?.message ?? error).slice(0, 500);
  }
  results.push(result);
  console.log(JSON.stringify(result));
  await page.close();
}
await browser.close();
