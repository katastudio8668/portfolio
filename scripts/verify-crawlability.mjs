import { readFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const [html, robots, sitemap] = await Promise.all([
  readFile(path.join(projectRoot, "dist", "index.html"), "utf8"),
  readFile(path.join(projectRoot, "dist", "robots.txt"), "utf8"),
  readFile(path.join(projectRoot, "dist", "sitemap.xml"), "utf8"),
]);

const requiredHtmlSignals = [
  "<title>Tran Thanh Tai",
  'name="robots" content="index, follow',
  'rel="canonical"',
  'type="application/ld+json"',
  "Senior Frontend Engineer",
  "SaaS Audit Workflow Platform",
  "Hospital Command Center Dashboard",
  "Clothing Rental Operations MVP",
  "Titan Technology",
  "thanhtai.itwork@gmail.com",
];

const missingSignals = requiredHtmlSignals.filter((signal) => !html.includes(signal));

if (/<div id="root">\s*<\/div>/.test(html)) {
  missingSignals.push("non-empty #root");
}

if (!robots.includes("User-agent: *") || !robots.includes("Allow: /")) {
  missingSignals.push("indexable robots.txt");
}

if (!robots.includes("Sitemap: https://tai-tran.vercel.app/sitemap.xml")) {
  missingSignals.push("robots sitemap declaration");
}

if (!sitemap.includes("<loc>https://tai-tran.vercel.app/</loc>")) {
  missingSignals.push("canonical sitemap URL");
}

if (missingSignals.length > 0) {
  throw new Error(`Crawlability verification failed: ${missingSignals.join(", ")}`);
}

console.log(`Crawlability verification passed (${html.length.toLocaleString()} HTML characters in initial response)`);
