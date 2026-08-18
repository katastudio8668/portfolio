import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";

describe("portfolio SEO shell", () => {
  it("exposes senior frontend positioning and proof without running the app", () => {
    const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");

    expect(html).toContain("Senior Frontend Engineer for SaaS & Admin Dashboards");
    expect(html).toContain("data-intensive React/Next.js apps");
    expect(html).toContain("Led a 7-person engineering team");
    expect(html).toContain("Kata Shop Rental Management MVP in 6 days");
    expect(html).toContain('"@type": "Person"');
  });
});
