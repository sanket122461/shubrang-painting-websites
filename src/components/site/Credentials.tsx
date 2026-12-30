import { Award, BadgeCheck, Building2, Calendar, Factory, FlaskConical, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

const sectors = [
  { icon: Building2, label: "Housing Societies" },
  { icon: Building2, label: "Builder Projects" },
  { icon: Factory, label: "Industrial Plants" },
  { icon: FlaskConical, label: "Pharma Industries" },
];

const milestones = [
  {
    icon: Calendar,
    title: "Established in 2015",
    text: "Started in 2015 with painting and repairing work, building our core competency in society repainting.",
  },
  {
    icon: Factory,
    title: "Builder, Industrial & Pharma",
    text: "Proven execution across residential builders, industrial units, and pharma facilities alongside housing societies.",
  },
  {
    icon: BadgeCheck,
    title: "Authorized Super Premium Applicators",
    text: "Authorized super premium applicators, emerged as one of Pune's top premium repainting applicators.",
  },
  {
    icon: Trophy,
    title: "5 Years of Principal Awards",
    text: "Awarded with prestigious awards by principal companies for the last 5 years across 50+ societies & 125+ lakh sq. ft.",
  },
];

export function Credentials({ className }: { className?: string }) {
  return (
    <section className={cn("px-5 py-24 lg:px-8 lg:py-32", className)}>
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="reveal lg:col-span-7">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Our journey since 2015
            </span>
            <h2 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">
              Authorized super premium applicators in Pune.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Established in 2015 as a painting and repairing specialist, Janvi Construction built
              its core competency in society repainting and emerged as one of Pune&apos;s top
              premium applicators — delivering over 50+ society projects and more than 125 lakh
              sq. ft. of painting work.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {sectors.map((s) => (
                <span
                  key={s.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium shadow-soft"
                >
                  <s.icon className="size-4 text-primary" />
                  {s.label}
                </span>
              ))}
            </div>
          </div>

          <div className="reveal relative overflow-hidden rounded-3xl bg-ink p-8 text-ink-foreground shadow-soft lg:col-span-5">
            <div className="absolute -right-12 -top-12 size-44 rounded-full bg-primary/25 blur-2xl" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-paint text-primary-foreground shadow-paint">
                  <Award className="size-6" />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-glow">
                    Recognised excellence
                  </div>
                  <div className="font-display text-lg font-bold">
                    Authorized Super Premium Applicators
                  </div>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ink-foreground/80">
                Awarded with prestigious awards by principal paint companies for the last 5 years
                for consistent quality, safety, and large-scale execution.
              </p>

              <div className="mt-7 grid grid-cols-3 gap-3 border-t border-ink-foreground/15 pt-6 text-center">
                <div>
                  <div className="font-display text-2xl font-extrabold text-primary-glow">50+</div>
                  <div className="mt-0.5 text-xs text-ink-foreground/70">Societies</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-extrabold text-primary-glow">125L+</div>
                  <div className="mt-0.5 text-xs text-ink-foreground/70">Sq. ft. painted</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-extrabold text-primary-glow">5 Yrs</div>
                  <div className="mt-0.5 text-xs text-ink-foreground/70">Awards streak</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m, i) => (
            <div
              key={m.title}
              className="reveal rounded-3xl border border-border bg-card p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground">
                <m.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
