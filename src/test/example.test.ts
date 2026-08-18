import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";

describe("portfolio SEO shell", () => {
  it("provides complete metadata and a prerender target", () => {
    const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");

    expect(html).toContain("Senior Frontend Engineer for SaaS & Admin Dashboards");
    expect(html).toContain("data-intensive React/Next.js apps");
    expect(html).toContain('"@type": "Person"');
    expect(html).toContain('name="robots" content="index, follow');
    expect(html).toContain('<div id="root"></div>');
    expect(html).toContain("#root *");
  });

  it("publishes one canonical, crawlable portfolio URL", () => {
    const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
    const robots = readFileSync(resolve(process.cwd(), "public/robots.txt"), "utf8");
    const sitemap = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf8");

    expect(html).toContain('<link rel="canonical" href="https://tai-tran.vercel.app/" />');
    expect(html).toContain('<meta name="twitter:image" content="https://tai-tran.vercel.app/profile.webp" />');
    expect(robots).toContain("Sitemap: https://tai-tran.vercel.app/sitemap.xml");
    expect(sitemap).toContain("<loc>https://tai-tran.vercel.app/</loc>");
  });
});
