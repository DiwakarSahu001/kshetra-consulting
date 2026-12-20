import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const origin = process.env.QA_BASE_URL || "http://127.0.0.1:3000";
const routes = [
  ["home", "/"], ["practices", "/practices"], ["verticals", "/verticals"], ["about", "/about"],
  ["work", "/work"], ["district-service-delivery", "/work/district-service-delivery"], ["msme-transformation", "/work/msme-transformation"],
  ["insights", "/insights"], ["contact", "/contact"], ["design-system", "/design-system"], ["documentation", "/documentation"],
  ["wireframes", "/wireframes"], ["fellowship", "/fellowship"], ["ecosystem", "/ecosystem"], ["architecture", "/architecture"], ["structural-audit", "/structural-audit"],
];
const viewports = [["desktop", 1440, 900], ["tablet", 768, 1024], ["mobile", 390, 844]];
const output = path.join(process.cwd(), "public", "final-evidence");
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const results = [];
for (let routeIndex = 0; routeIndex < routes.length; routeIndex++) {
  const [name, route] = routes[routeIndex];
  const routeResult = { route, name, checks: [] };
  for (const [device, width, height] of viewports) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    page.setDefaultNavigationTimeout(30000);
    const check = { device, viewport: `${width}x${height}`, status: "failed", screenshot: null, error: null };
    try {
      const response = await page.goto(new URL(route, origin).href, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(250);
      const details = await page.evaluate(() => {
        const visible = (element) => { const r=element.getBoundingClientRect(),s=getComputedStyle(element); return r.width>0&&r.height>0&&s.display!=="none"&&s.visibility!=="hidden"; };
        const h1=document.querySelector("h1");
        const navs=[...document.querySelectorAll("nav")];
        const visibleNavLinks=navs.flatMap(nav=>[...nav.querySelectorAll("a")].filter(visible)).length;
        const visibleMenuButtons=[...document.querySelectorAll("button")].filter(visible).map(b=>`${b.getAttribute("aria-label")||""} ${b.innerText||""}`.trim()).filter(Boolean);
        const grids=[...document.querySelectorAll("[class*='grid-cols']")].filter(visible).slice(0,6).map(el=>({columns:getComputedStyle(el).gridTemplateColumns.split(" ").length, width:Math.round(el.getBoundingClientRect().width)}));
        return {title:document.title,h1:h1?.innerText?.trim()||null,scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth,overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+1,visibleNavLinks,visibleMenuButtons,gridSamples:grids,footerPresent:!!document.querySelector("footer"),fontSize:h1?getComputedStyle(h1).fontSize:null};
      });
      Object.assign(check, details, {httpStatus:response?.status()??null});
      check.status=response&&response.status()<400?"passed":"http-error";
      const filename=`${String(routeIndex+1).padStart(2,"0")}-${name}-${device}.png`;
      await page.screenshot({path:path.join(output,filename),animations:"disabled",timeout:30000});
      check.screenshot=filename;
    } catch(error) { check.error=String(error?.message??error).slice(0,450); }
    routeResult.checks.push(check);
    await page.close();
  }
  results.push(routeResult);
  console.log(`${route}: ${routeResult.checks.map(c=>`${c.device}=${c.status}${c.overflow?" overflow":""}`).join("; ")}`);
}
await browser.close();
const report={generatedAt:new Date().toISOString(),origin,viewports:viewports.map(([name,width,height])=>({name,width,height})),routes:results};
await writeFile(path.join(output,"responsive-results.json"),JSON.stringify(report,null,2)+"\n","utf8");
