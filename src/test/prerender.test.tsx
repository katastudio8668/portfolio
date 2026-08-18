// @vitest-environment node

import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

describe("crawler-facing prerender", () => {
  it("renders the complete portfolio into the initial HTML", () => {
    const html = render("/");

    expect(html).toContain("<h1");
    expect(html).toContain("Lập Trình Thiên Đạo");
    expect(html).toContain("Tài Trần");
    expect(html).toContain("AI-native Software Engineer / Product Builder");
    expect(html).toContain("10+");
    expect(html).toContain("Featured Projects");
    expect(html).toContain("NovelOS");
    expect(html).toContain("SaaS Audit Workflow Platform");
    expect(html).toContain("Hospital Command Center Dashboard");
    expect(html).toContain("Experience");
    expect(html).toContain("Titan Technology");
    expect(html).toContain("thanhtai.itwork@gmail.com");
  });

  it("keeps proof sections visible before any scroll-trigger animation runs", () => {
    const html = render("/");
    const sectionPairs = [
      ["home", "profile"],
      ["profile", "projects"],
      ["projects", "experience"],
      ["experience", "skills"],
      ["skills", "contact"],
    ] as const;

    for (const [start, end] of sectionPairs) {
      const sectionHtml = html.match(new RegExp(`<section id="${start}"[\\s\\S]*?<section id="${end}"`))?.[0];

      expect(sectionHtml, `${start} section should be rendered`).toBeDefined();
      expect(sectionHtml).not.toContain("opacity:0");
      expect(sectionHtml).toContain("data-progressive-reveal");
    }

    const contactHtml = html.match(/<section id="contact"[\s\S]*?<\/section>/)?.[0];
    expect(contactHtml, "contact section should be rendered").toBeDefined();
    expect(contactHtml).not.toContain("opacity:0");
    expect(contactHtml).toContain("data-progressive-reveal");
  });
});
