import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import {
  About,
  Certifications,
  Projects,
  Roadmap,
  Services,
  Skills,
} from "@/components/portfolio/Sections";
import { Contact, Footer, type ContactPrefill } from "@/components/portfolio/Contact";
import {
  isProjectFilter,
  isSkillFilter,
  type ProjectFilter,
  type Service,
  type SkillFilter,
} from "@/content/portfolio";

type PortfolioSearch = { skills?: SkillFilter; projects?: ProjectFilter };

const title = "Sinan — Digital Marketer in Bengaluru | SEO, Paid Ads & Analytics";
const description =
  "Sinan pairs a BBA in Logistics with WMA's 150+ hour digital marketing training: SEO, AI SEO, Google Ads, social media and analytics for growing businesses.";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): PortfolioSearch => {
    const out: PortfolioSearch = {};
    const skills = search["skills"];
    const projects = search["projects"];
    if (isSkillFilter(skills) && skills !== "all") out.skills = skills;
    if (isProjectFilter(projects) && projects !== "all") out.projects = projects;
    return out;
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [prefill, setPrefill] = useState<ContactPrefill | null>(null);

  function setFilters(next: PortfolioSearch) {
    void navigate({ to: ".", search: next, replace: true, resetScroll: false });
  }

  function onSkillFilter(f: SkillFilter) {
    const next: PortfolioSearch = {};
    if (f !== "all") next.skills = f;
    if (search.projects) next.projects = search.projects;
    setFilters(next);
  }

  function onProjectFilter(f: ProjectFilter) {
    const next: PortfolioSearch = {};
    if (search.skills) next.skills = search.skills;
    if (f !== "all") next.projects = f;
    setFilters(next);
  }

  function onInquire(s: Service) {
    setPrefill((prev) => ({
      option: s.option,
      message: `Hi Sinan, I'd like a quote for: ${s.title}.`,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Services onInquire={onInquire} />
        <Skills filter={search.skills ?? "all"} onFilter={onSkillFilter} />
        <Roadmap />
        <Projects filter={search.projects ?? "all"} onFilter={onProjectFilter} />
        <Certifications />
        <Contact prefill={prefill} />
      </main>
      <Footer />
    </div>
  );
}
