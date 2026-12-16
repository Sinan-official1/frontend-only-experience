import { describe, expect, it } from "vitest";
import { filterProjects, filterSkillGroups, skillGroups, projects } from "@/content/portfolio";

describe("skills filter", () => {
  it("shows every group for All and one group per tab", () => {
    expect(filterSkillGroups("all")).toHaveLength(3);
    expect(filterSkillGroups("seo").map((g) => g.title)).toEqual(["Web, Content & SEO"]);
    expect(filterSkillGroups("paid").map((g) => g.title)).toEqual(["Paid Media & Social Channels"]);
    expect(filterSkillGroups("strategy")[0]?.skills).toContain("AI Tools");
    expect(skillGroups.flatMap((g) => g.skills)).toHaveLength(38);
  });
});

describe("projects filter", () => {
  it("matches each project to its filter", () => {
    expect(filterProjects("all")).toHaveLength(projects.length);
    expect(filterProjects("seo").map((p) => p.id)).toEqual(["seo-audit"]);
    expect(filterProjects("paid").map((p) => p.id)).toEqual(["freight-lead-gen", "multi-channel"]);
    expect(filterProjects("full").map((p) => p.id)).toContain("multi-channel");
  });
});
