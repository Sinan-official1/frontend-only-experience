import { useState } from "react";
import {
  ArrowRight,
  Award,
  BarChart3,
  Check,
  GraduationCap,
  LayoutTemplate,
  Search,
  Share2,
  Target,
  Truck,
} from "lucide-react";
import thoughtful from "@/assets/sinan-thoughtful.webp.asset.json";
import {
  certificationStatus,
  certifications,
  education,
  filterProjects,
  filterSkillGroups,
  highlights,
  projectFilters,
  roadmap,
  services,
  skillFilters,
  trainingFeatures,
  type Project,
  type ProjectFilter,
  type Service,
  type SkillFilter,
} from "@/content/portfolio";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FilterTabs, Section } from "./ui";

const serviceIcons = {
  search: Search,
  target: Target,
  share: Share2,
  layout: LayoutTemplate,
  chart: BarChart3,
  truck: Truck,
} as const;

export function About() {
  return (
    <Section
      id="about"
      tone="card"
      eyebrow="About"
      title="The Dual Advantage: Logistics + Digital Marketing"
    >
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              A BBA in Logistics trained me to map end-to-end flows, eliminate bottlenecks, track
              unit economics, and optimize timelines. A shipment and a customer follow the same
              logic: every handoff either adds value or adds delay.
            </p>
            <p>
              That thinking translates directly into marketing. I build structured acquisition
              funnels, watch ad spend efficiency the way an operations team watches cost per unit,
              improve conversion rates step by step, and run campaigns on a clear plan.
            </p>
          </div>
          <div className="mt-8 flex items-center gap-5 rounded-2xl border border-border bg-background p-4">
            <div className="size-24 shrink-0 overflow-hidden rounded-xl bg-linear-to-b from-primary-soft to-amber-soft">
              <img
                src={thoughtful.url}
                alt="Sinan thinking, hand on chin"
                width={1000}
                height={1200}
                loading="lazy"
                className="size-full object-cover object-top"
              />
            </div>
            <p className="min-w-0 font-display text-lg leading-snug font-semibold">
              "I treat a marketing funnel like a supply chain: measure every stage, then fix the
              slowest one first."
            </p>
          </div>
        </div>
        <ul className="space-y-4">
          {highlights.map((h, i) => (
            <li
              key={h.title}
              className="card-lift flex gap-4 rounded-2xl border border-border bg-background p-6"
            >
              <span className="font-display text-2xl font-extrabold text-amber tabular-nums">
                0{i + 1}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-bold">{h.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function Services({ onInquire }: { onInquire: (service: Service) => void }) {
  return (
    <Section
      id="services"
      eyebrow="How I Can Help Your Business Grow"
      title="Digital Marketing Services"
      intro="Structured, ROI-focused execution for startups, local businesses, e-commerce brands, and B2B/logistics companies."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => {
          const Icon = serviceIcons[s.icon];
          return (
            <article
              key={s.title}
              className="card-lift flex flex-col rounded-2xl border border-border bg-card p-6"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-5 text-lg leading-snug font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-amber-deep" />
                    <span className="min-w-0">{d}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={() => onInquire(s)}
                aria-label={`Request a quote for ${s.title}`}
                className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary hover:text-primary-deep"
              >
                Request a Quote / Inquire <ArrowRight className="size-4" />
              </a>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

export function Skills({
  filter,
  onFilter,
}: {
  filter: SkillFilter;
  onFilter: (f: SkillFilter) => void;
}) {
  const groups = filterSkillGroups(filter);
  return (
    <Section
      id="skills"
      tone="card"
      eyebrow="Curriculum & Skills"
      title="Interactive Curriculum & Skills Matrix"
      intro="Every module covered in the WMA Modern Digital Marketing Program. Filter by area."
    >
      <FilterTabs label="Filter skills" options={skillFilters} value={filter} onChange={onFilter} />
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {groups.map((g) => (
          <div
            key={g.key}
            className={
              "rounded-2xl border border-border bg-background p-6 " +
              (groups.length === 1 ? "lg:col-span-3" : "")
            }
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-lg font-bold">{g.title}</h3>
              <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                {g.skills.length} modules
              </span>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-sm transition hover:border-primary hover:text-primary"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Roadmap() {
  return (
    <Section
      id="roadmap"
      eyebrow="Training"
      title="WMA's 5E Roadmap & Training Highlights"
      intro="The five-step path of the program, from first class to certification."
    >
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {roadmap.map((r, i) => (
          <li key={r.step} className="card-lift relative rounded-2xl border border-border bg-card p-5">
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground tabular-nums">
              {i + 1}
            </span>
            <h3 className="mt-4 text-lg font-bold">{r.step}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
          </li>
        ))}
      </ol>
      <ul className="mt-8 flex flex-wrap gap-3 rounded-2xl border border-border bg-ink p-5 text-ink-foreground">
        {trainingFeatures.map((f) => (
          <li
            key={f}
            className="flex items-center gap-2 rounded-full border border-ink-foreground/20 px-4 py-2 text-sm font-medium"
          >
            <span className="size-1.5 rounded-full bg-amber" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Projects({
  filter,
  onFilter,
}: {
  filter: ProjectFilter;
  onFilter: (f: ProjectFilter) => void;
}) {
  const [open, setOpen] = useState<Project | null>(null);
  const list = filterProjects(filter);
  return (
    <Section
      id="projects"
      tone="card"
      eyebrow="Projects"
      title="Projects & Case Studies Showcase"
      intro="Capstone project templates from my training. Results are filled in as each live campaign completes."
    >
      <FilterTabs
        label="Filter projects"
        options={projectFilters}
        value={filter}
        onChange={onFilter}
      />
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setOpen(p)}
            className="card-lift group flex flex-col rounded-2xl border border-border bg-background p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span className="self-start rounded-full bg-amber-soft px-3 py-1 text-xs font-semibold text-amber-deep">
              Capstone template
            </span>
            <h3 className="mt-4 text-lg leading-snug font-bold">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.focus}</p>
            <span className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary-deep"
                >
                  {t}
                </span>
              ))}
            </span>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary">
              View case study
              <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </span>
          </button>
        ))}
      </div>

      <Dialog open={open !== null} onOpenChange={(v) => (v ? null : setOpen(null))}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          {open ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl leading-tight">
                  {open.title}
                </DialogTitle>
                <DialogDescription>{open.tags.join(" • ")}</DialogDescription>
              </DialogHeader>
              <div className="space-y-6 text-sm leading-relaxed">
                <div>
                  <h4 className="text-xs font-semibold tracking-[0.16em] text-amber-deep uppercase">
                    Objective
                  </h4>
                  <p className="mt-2 text-base">{open.objective}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-[0.16em] text-amber-deep uppercase">
                    Execution Steps
                  </h4>
                  <ol className="mt-2 space-y-2">
                    {open.steps.map((s, i) => (
                      <li key={s} className="flex gap-3">
                        <span className="font-display font-bold text-primary tabular-nums">
                          {i + 1}.
                        </span>
                        <span className="min-w-0">{s}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-[0.16em] text-amber-deep uppercase">
                    Tools Used
                  </h4>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {open.tools.map((t) => (
                      <li key={t} className="rounded-full border border-border px-3 py-1">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-[0.16em] text-amber-deep uppercase">
                    Outcomes / Learnings
                  </h4>
                  <ul className="mt-2 space-y-1.5 rounded-xl border border-dashed border-input bg-secondary p-4 text-muted-foreground">
                    {open.outcomes.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </Section>
  );
}

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Credentials" title="Education & Certifications">
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((e) => (
          <article key={e.title} className="card-lift flex gap-4 rounded-2xl border border-border bg-card p-6">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <GraduationCap className="size-6" />
            </span>
            <div className="min-w-0">
              <span
                className={
                  "inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold " +
                  (e.status === "Completed"
                    ? "bg-primary-soft text-primary-deep"
                    : "bg-amber-soft text-amber-deep")
                }
              >
                {e.status}
              </span>
              <h3 className="mt-2 text-lg leading-snug font-bold">{e.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{e.place}</p>
            </div>
          </article>
        ))}
      </div>
      <h3 className="mt-14 text-xl font-bold">Certifications Showcase</h3>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c) => (
          <li key={c.name} className="card-lift flex gap-4 rounded-2xl border border-border bg-card p-5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-amber-soft text-amber-deep">
              <Award className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                {c.issuer}
              </p>
              <p className="mt-1 leading-snug font-semibold">{c.name}</p>
              <p className="mt-1.5 text-xs text-muted-foreground">{certificationStatus}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
