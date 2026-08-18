import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";

describe("portfolio SEO shell", () => {
  it("provides complete metadata and a prerender target", () => {
    const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");

    expect(html).toContain("Lập Trình Thiên Đạo · Tài Trần");
    expect(html).toContain("AI-native Software Engineer");
    expect(html).toContain("10+ years");
    expect(html).toContain('"@type": "Person"');
    expect(html).toContain('name="robots" content="index, follow');
    expect(html).toContain('<div id="root"></div>');
    expect(html).toContain("#root *");
  });

  it("publishes one canonical, crawlable portfolio URL", () => {
    const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
    const robots = readFileSync(resolve(process.cwd(), "public/robots.txt"), "utf8");
    const sitemap = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf8");

    expect(html).toContain('<link rel="canonical" href="https://laptrinhthiendao.vercel.app/" />');
    expect(html).toContain('<meta name="twitter:image" content="https://laptrinhthiendao.vercel.app/profile.webp" />');
    expect(robots).toContain("Sitemap: https://laptrinhthiendao.vercel.app/sitemap.xml");
    expect(sitemap).toContain("<loc>https://laptrinhthiendao.vercel.app/</loc>");
  });
});
