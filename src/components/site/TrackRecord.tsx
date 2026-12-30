import { Building2, CheckCircle2, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

const achievements = [
  {
    icon: Building2,
    count: "50+",
    title: "Re-painting projects completed",
    description:
      "Successfully completed repainting work for over 50 residential housing societies and commercial buildings.",
  },
  {
    icon: Layers,
    count: "100+",
    title: "Fresh painting, texture & waterproofing projects",
    description:
      "Executed projects involving fresh painting, decorative texture finishes, and chemical waterproofing solutions.",
  },
];

const highlights = ["Quality Workmanship", "Skilled Team", "Durable Results"];

export function TrackRecord({ className }: { className?: string }) {
  return (
    <section className={cn("bg-secondary px-5 py-24 lg:px-8 lg:py-28", className)}>
      <div className="mx-auto max-w-7xl">
        <div className="reveal mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Our track record &amp; experience
          </span>
          <h2 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">
            Proven residential &amp; commercial workmanship.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            With a proven track record of delivering quality workmanship, Janvi Construction has
            successfully completed numerous residential and commercial projects. Our experience,
            skilled workforce, and commitment to excellence enable us to deliver durable, reliable,
            and professional painting, texture, and waterproofing solutions.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {achievements.map((item, i) => (
            <article
              key={item.title}
              className="reveal flex flex-col justify-between rounded-3xl border border-border bg-card p-8 shadow-soft transition-transform duration-300 hover:-translate-y-1 sm:p-10"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="font-display text-5xl font-extrabold text-gradient-paint sm:text-6xl">
                  {item.count}
                </div>
                <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-gradient-paint text-primary-foreground shadow-paint">
                  <item.icon className="size-6" />
                </span>
              </div>
              <div className="mt-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-primary sm:text-sm">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-10 flex justify-center">
          <ul className="inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-2xl border border-border bg-card px-7 py-4 text-sm font-semibold shadow-soft sm:rounded-full">
            {highlights.map((label, i) => (
              <li key={label} className="flex items-center gap-2">
                {i > 0 && (
                  <span aria-hidden="true" className="mr-4 hidden text-border sm:inline">
                    •
                  </span>
                )}
                <CheckCircle2 className="size-4 text-sage" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
