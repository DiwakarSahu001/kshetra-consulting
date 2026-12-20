import { readFile, writeFile } from "node:fs/promises";
const file = "screenshot-manifest.json";
const data = JSON.parse(await readFile(file, "utf8"));
const checkedAt = new Date().toISOString();
const inspected = [
  { id: 7, finalUrl: "https://tiffin.bdo.in/", title: "The Indian Tiffin | International newsletter with expert insights on Indian trends", note: "Rendered body text and headings read; confirmed recurring content formats, past editions and subscribe route." },
  { id: 14, finalUrl: "https://www.ispp.org.in/", title: "Public Policy Courses India | PDM & Executive Programmes | ISPP", note: "Rendered body text and headings read; confirmed programme pathways, academic philosophy, leadership, faculty, placement, alumni, events and blogs." },
  { id: 17, finalUrl: "https://www.orfonline.org/", title: "Observer Research Foundation | Ideas | Forums | Leadership | Impact", note: "Rendered body text and headings read; confirmed research updates, initiatives, publication content types, events and forums." },
  { id: 21, finalUrl: "https://indusaction.org/the-what-how-of-our-work/", title: "Our Model - Indus Action", note: "Rendered body text and headings read; confirmed three work pillars, product examples, protocols and partner call to action." },
];
for (const item of inspected) {
  const target = data.institutions.find(x => x.id === item.id);
  if (!target) throw new Error(`Manifest entry ${item.id} missing`);
  target.finalUrl = item.finalUrl;
  target.httpStatus = 200;
  target.title = item.title;
  target.status = "captured-and-text-verified";
  target.textInspection = { method: "Playwright DOM rendered body innerText and h1-h3 headings", status: "read", checkedAt, note: item.note };
}
await writeFile(file, JSON.stringify(data, null, 2) + "\n", "utf8");
