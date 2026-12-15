import { readFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const [html, robots, sitemap, llms] = await Promise.all([
  readFile(path.join(projectRoot, "dist", "index.html"), "utf8"),
  readFile(path.join(projectRoot, "dist", "robots.txt"), "utf8"),
  readFile(path.join(projectRoot, "dist", "sitemap.xml"), "utf8"),
  readFile(path.join(projectRoot, "dist", "llms.txt"), "utf8"),
]);

const requiredHtmlSignals = [
  "<title>Lập Trình Thiên Đạo · Tài Trần",
  'name="robots" content="index, follow',
  'rel="canonical"',
  'type="application/ld+json"',
  "AI-native Software Engineer / Product Builder",
  "10+",
  "Featured Projects",
  "NovelOS",
  "SaaS Audit Workflow Platform",
  "Hospital Command Center Dashboard",
  "Experience",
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

if (!robots.includes("Sitemap: https://thanhtai-tran.vercel.app/sitemap.xml")) {
  missingSignals.push("robots sitemap declaration");
}

if (!sitemap.includes("<loc>https://thanhtai-tran.vercel.app/</loc>")) {
  missingSignals.push("canonical sitemap URL");
}

for (const crawler of ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "ClaudeBot", "PerplexityBot"]) {
  if (!robots.includes(`User-agent: ${crawler}`)) {
    missingSignals.push(`crawler allow rule: ${crawler}`);
  }
}

if (!llms.includes("Tài Trần") || !llms.includes("https://thanhtai-tran.vercel.app/")) {
  missingSignals.push("machine-readable llms.txt");
}

if ([html, robots, sitemap, llms].some((value) => value.includes("https://laptrinhthiendao.vercel.app"))) {
  missingSignals.push("legacy canonical domain reference");
}

if (missingSignals.length > 0) {
  throw new Error(`Crawlability verification failed: ${missingSignals.join(", ")}`);
}

console.log(`Crawlability verification passed (${html.length.toLocaleString()} HTML characters in initial response)`);
