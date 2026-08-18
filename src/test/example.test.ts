import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";

describe("portfolio SEO shell", () => {
  it("exposes senior frontend positioning and proof without running the app", () => {
    const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");

    expect(html).toContain("Senior Frontend Engineer for SaaS & Admin Dashboards");
    expect(html).toContain("data-intensive React/Next.js apps");
    expect(html).toContain("Led a 7-person engineering team");
    expect(html).toContain("Clothing Rental Operations MVP");
    expect(html).not.toContain("in 6 days");
    expect(html).toContain('"@type": "Person"');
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
