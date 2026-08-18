// @vitest-environment node

import { describe, expect, it } from "vitest";
import { render } from "@/entry-server";

describe("crawler-facing prerender", () => {
  it("renders the complete portfolio into the initial HTML", () => {
    const html = render("/");

    expect(html).toContain("<h1");
    expect(html).toContain("Tran Thanh Tai");
    expect(html).toContain("Senior Frontend Engineer");
    expect(html).toContain("SaaS Audit Workflow Platform");
    expect(html).toContain("Hospital Command Center Dashboard");
    expect(html).toContain("Titan Technology");
    expect(html).toContain("thanhtai.itwork@gmail.com");
  });
});
