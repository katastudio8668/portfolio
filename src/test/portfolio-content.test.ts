import { describe, expect, it } from "vitest";
import {
  candidateProfile,
  flagshipCaseStudies,
  publicProjectArchive,
} from "@/data/portfolio";

describe("recruiter-facing portfolio content", () => {
  it("positions the brand and candidate as an AI-native product builder", () => {
    expect(candidateProfile.brand).toBe("Lập Trình Thiên Đạo");
    expect(candidateProfile.name.en).toBe("Tài Trần");
    expect(candidateProfile.role.en).toBe("AI-native Software Engineer / Product Builder");
    expect(candidateProfile.focus.en).toContain("AI-native");
    expect(candidateProfile.focus.en).toContain("SaaS");
    expect(candidateProfile.experienceYears).toBe("10+");
    expect(candidateProfile.location.en).toBe("Vietnam");
    expect(candidateProfile.portfolioUrl).toBe("https://laptrinhthiendao.vercel.app/");
  });

  it("leads with NovelOS and explains each flagship as a complete case study", () => {
    expect(flagshipCaseStudies.map((project) => project.title.en)).toEqual([
      "NovelOS",
      "SaaS Audit Workflow Platform",
      "Hospital Command Center Dashboard",
    ]);

    for (const project of flagshipCaseStudies) {
      expect(project.context.en.length).toBeGreaterThan(20);
      expect(project.ownership.en.length).toBeGreaterThan(20);
      expect(project.architecture.en.length).toBeGreaterThan(20);
      expect(project.hardProblems.en.length).toBeGreaterThan(20);
      expect(project.result.en.length).toBeGreaterThan(20);
      expect(project.stack.length).toBeGreaterThanOrEqual(3);
    }

    expect(flagshipCaseStudies[0].proof.en).toContain("in development");
  });

  it("puts the newest personal products first in the public archive", () => {
    expect(publicProjectArchive.slice(0, 2).map((project) => project.url)).toEqual([
      "https://gpts-mcp.vercel.app/",
      "https://novelos-studio.vercel.app/",
    ]);
  });

  it("includes independently verifiable product proof", () => {
    const tinhVanCac = publicProjectArchive.find((project) => project.title === "Tinh Văn Các");

    expect(tinhVanCac?.url).toContain("play.google.com/store/apps/details");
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
