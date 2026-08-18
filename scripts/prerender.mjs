import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const projectRoot = process.cwd();
const outputPath = path.join(projectRoot, "dist", "index.html");
const serverEntryPath = path.join(
  projectRoot,
  "node_modules",
  ".cache",
  "portfolio-ssr",
  "entry-server.js",
);
const rootMarker = '<div id="root"></div>';

const [template, serverEntry] = await Promise.all([
  readFile(outputPath, "utf8"),
  import(pathToFileURL(serverEntryPath).href),
]);

if (!template.includes(rootMarker)) {
  throw new Error(`Cannot prerender: ${rootMarker} was not found in dist/index.html`);
}

const appHtml = serverEntry.render("/");

if (!appHtml.includes("Tran Thanh Tai") || !appHtml.includes("SaaS Audit Workflow Platform")) {
  throw new Error("Cannot prerender: server output is missing critical portfolio content");
}

const prerenderedDocument = template.replace(
  rootMarker,
  `<div id="root">${appHtml}</div>`,
);

await writeFile(outputPath, prerenderedDocument, "utf8");

console.log(`Prerendered / into dist/index.html (${appHtml.length.toLocaleString()} HTML characters)`);
