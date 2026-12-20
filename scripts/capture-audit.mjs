import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "public", "audit-evidence");
await mkdir(out, { recursive: true });
const targets = [
  ["ylac-cohort", "https://theylacproject.com/cohort-led"], ["thenudge-people-partners", "https://www.thenudge.org/people-and-partners/"], ["isdm", "https://www.isdm.org.in/"], ["sattva", "https://www.sattva.co.in/"],
  ["ilss-founders", "https://indialeadersforsocialsector.com/ilss-founders/"], ["iihs", "https://iihs.co.in/"], ["tiffin-bdo", "https://tiffin.bdo.in/"], ["bdo", "https://www.bdo.in/"],
  ["atma", "https://atma.org.in/"], ["india-partner-network", "https://www.indiapartnernetwork.org/registration"], ["cegis", "https://www.cegis.org/"], ["india-data-insights", "https://indiadatainsights.com/about/"],
  ["ieg", "https://iegindia.org/"], ["ispp", "https://www.ispp.org.in/"], ["ggi", "https://www.globalgovernanceinitiative.org/"], ["cppr", "https://www.cppr.in/fellows"],
  ["orf", "https://www.orfonline.org/"], ["impri", "https://www.impriindia.com/"], ["aspen", "https://www.aspeninstitute.org/"], ["project-deep", "https://project-deep.org/"],
  ["indus-action", "https://indusaction.org/the-what-how-of-our-work/"], ["dalberg", "https://dalberg.com/"], ["samhita-teams", "https://www.samhita.org/teams"], ["samagra-amrit-series", "https://samagragovernance.in/amritseries/"]
];
const browser = await chromium.launch({ headless: true });
const manifest = [];
const previous = JSON.parse(await (await import("node:fs/promises")).readFile(path.join(root, "screenshot-manifest.json"), "utf8").catch(() => '{"institutions":[]}'));
const previousById = new Map(previous.institutions.map(x => [x.id, x]));
for (let i = 0; i < targets.length; i++) {
  const [slug, url] = targets[i];
  const prefix = `${String(i + 1).padStart(2, "0")}-${slug}`;
  const entry = { id: i + 1, slug, requestedUrl: url, finalUrl: null, status: "failed", error: null, screenshots: [] };
  const old = previousById.get(i + 1);
  if (old?.screenshots?.filter(x => x.saved).length === 3) { manifest.push(old); continue; }
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  page.setDefaultNavigationTimeout(30000);
  page.setDefaultTimeout(30000);
  try {
    const response = await page.goto(url, { waitUntil: "domcontentloaded" });
    entry.finalUrl = page.url();
    await page.waitForTimeout(1800);
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 650) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(500);
    const desktop = `${prefix}-desktop.png`;
    await page.screenshot({ path: path.join(out, desktop) });
    entry.screenshots.push({ filename: desktop, kind: "desktop 1440x900", saved: true });
    try { const full = `${prefix}-full.png`; await page.screenshot({ path: path.join(out, full), fullPage: true, timeout: 20000 }); entry.screenshots.push({ filename: full, kind: "full page", saved: true }); } catch (e) { entry.screenshots.push({ filename: `${prefix}-full.png`, kind: "full page", saved: false, error: String(e.message).slice(0, 220) }); }
    let heading = page.locator("h1, main h2, article h2").first();
    let sectionName = "visible page section";
    if (await heading.count()) { sectionName = ((await heading.innerText().catch(() => "")) || sectionName).trim().slice(0, 100); await heading.scrollIntoViewIfNeeded({ timeout: 5000 }).catch(() => {}); }
    const section = `${prefix}.png`;
    await page.screenshot({ path: path.join(out, section) });
    entry.screenshots.push({ filename: section, kind: "relevant section", section: sectionName, saved: true });
    entry.httpStatus = response?.status() ?? null;
    entry.title = await page.title().catch(() => "");
    entry.status = response && response.status() >= 400 ? "http-error-screenshot-saved" : "captured";
  } catch (e) {
    entry.error = String(e.message).slice(0, 350);
    for (const [suffix, kind, fullPage] of [["-desktop.png", "desktop 1440x900", false], [".png", "relevant section fallback", false], ["-full.png", "full page", true]]) {
      const filename = `${prefix}${suffix}`;
      if (entry.screenshots.some(x => x.filename === filename && x.saved)) continue;
      try { await page.screenshot({ path: path.join(out, filename), fullPage, timeout: 30000 }); entry.screenshots.push({ filename, kind, saved: true }); } catch (err) { entry.screenshots.push({ filename, kind, saved: false, error: String(err.message).slice(0, 180) }); }
    }
  }
  manifest.push(entry);
  console.log(`${String(i + 1).padStart(2, "0")} ${slug}: ${entry.status}`);
  await page.close();
  await writeFile(path.join(root, "screenshot-manifest.json"), JSON.stringify({ generatedAt: new Date().toISOString(), viewport: "1440x900", institutions: manifest }, null, 2));
}
await browser.close();
await writeFile(path.join(root, "screenshot-manifest.json"), JSON.stringify({ generatedAt: new Date().toISOString(), viewport: "1440x900", institutions: manifest }, null, 2));
