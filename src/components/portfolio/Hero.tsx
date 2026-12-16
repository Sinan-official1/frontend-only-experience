import { ArrowRight, MapPin } from "lucide-react";
import portrait from "@/assets/sinan-portrait.webp.asset.json";
import { journey, sampleKpis } from "@/content/portfolio";
import { btnPrimary, btnSecondary } from "./ui";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-primary-soft blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-64 left-[-15%] size-[28rem] rounded-full bg-amber-soft blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pt-14 pb-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20 lg:pb-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-muted-foreground shadow-card">
            <span className="size-2 shrink-0 rounded-full bg-amber" aria-hidden="true" />
            BBA Logistics Graduate • WMA Digital Marketing Trainee • Bengaluru
          </p>
          <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold text-balance sm:text-5xl lg:text-[3.5rem]">
            Operational Precision Meets{" "}
            <span className="text-primary">Full-Funnel Digital Marketing.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Hi, I'm Sinan. I bring supply chain analytical thinking, process discipline, and
            hands-on training from Web Marketing Academy's 150+ hour Modern Digital Marketing
            Program—spanning SEO, AI SEO (GEO/AEO), paid ads, analytics, and live campaigns.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#services" className={btnPrimary}>
              Explore Services <ArrowRight className="size-4" />
            </a>
            <a href="#projects" className={btnSecondary}>
              View Projects
            </a>
          </div>
          <div className="mt-10">
            <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              5E Journey
            </p>
            <ol className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm font-medium">
              {journey.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="rounded-full bg-amber-soft px-3 py-1 text-amber-deep">{step}</span>
                  {i < journey.length - 1 ? (
                    <ArrowRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-lift">
            <div className="relative aspect-[4/5] bg-linear-to-b from-primary-soft via-card to-amber-soft">
              <img
                src={portrait.url}
                alt="Portrait of Sinan in a black suit"
                width={975}
                height={1300}
                fetchPriority="high"
                className="absolute inset-x-0 bottom-0 mx-auto h-[96%] w-auto max-w-none object-contain object-bottom"
              />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-4">
              <div className="min-w-0">
                <p className="font-display text-lg font-bold">Sinan</p>
                <p className="truncate text-sm text-muted-foreground">Digital Marketer</p>
              </div>
              <p className="flex shrink-0 items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-4 text-primary" /> Bengaluru
              </p>
            </div>
          </div>

          <div className="relative z-10 mx-4 -mt-6 rounded-2xl border border-border bg-card p-5 shadow-lift sm:absolute sm:top-8 sm:-left-10 sm:mx-0 sm:mt-0 sm:w-64 lg:-left-16">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold">Live-campaign KPIs</p>
              <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                Sample
              </span>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4">
              {sampleKpis.map((k) => (
                <div key={k.label}>
                  <dt className="text-xs text-muted-foreground">{k.label}</dt>
                  <dd className="font-display text-xl font-bold tabular-nums">{k.value}</dd>
                  <dd className="text-[11px] text-muted-foreground">{k.note}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
