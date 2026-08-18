import { describe, expect, it } from "vitest";
import {
  candidateProfile,
  flagshipCaseStudies,
  publicProjectArchive,
} from "@/data/portfolio";

describe("recruiter-facing portfolio content", () => {
  it("identifies the candidate and specialization without interpretation", () => {
    expect(candidateProfile.name.en).toBe("Tran Thanh Tai");
    expect(candidateProfile.role.en).toBe("Senior Frontend Engineer");
    expect(candidateProfile.focus.en).toContain("SaaS");
    expect(candidateProfile.focus.en).toContain("admin");
    expect(candidateProfile.experienceYears).toBe("9+");
    expect(candidateProfile.location.en).toBe("Vietnam");
  });

  it("leads with CV-backed operational case studies", () => {
    expect(flagshipCaseStudies.map((project) => project.title.en)).toEqual([
      "SaaS Audit Workflow Platform",
      "Hospital Command Center Dashboard",
      "Clothing Rental Operations MVP",
    ]);

    for (const project of flagshipCaseStudies) {
      expect(project.context.en.length).toBeGreaterThan(20);
      expect(project.ownership.en.length).toBeGreaterThan(20);
      expect(project.outcome.en.length).toBeGreaterThan(20);
      expect(project.stack.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("does not present known dead deployments as live proof", () => {
    const knownDeadDeployments = [
      "kata-shop.vercel.app",
      "tttgalaxy-admin.vercel.app",
      "an-spa.vercel.app",
      "xem-than-so.vercel.app",
      "vn-historical-map.vercel.app",
      "vouucac.com",
    ];
    const publicUrls = publicProjectArchive.flatMap((project) =>
      project.url ? [project.url] : [],
    );

    for (const url of publicUrls) {
      expect(knownDeadDeployments.some((host) => url.includes(host))).toBe(false);
    }
  });
});
