import { ShieldCheck } from "lucide-react";
import interiorImg from "@/assets/interior-painting.jpg";
import { cn } from "@/lib/utils";

const interiorSteps = [
  "Sanding the Surface and Wiping It Clean",
  "Application of 1st Coat of Suitable Primer",
  "Application of 2 Coats of Putty",
  "Application of 2nd Coat of Suitable Primer",
  "Application of 2 Coats of Topcoat Paint",
];

export function InteriorProcess({ className }: { className?: string }) {
  return (
    <section className={cn("bg-secondary px-5 py-24 lg:px-8 lg:py-28", className)}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <div className="reveal lg:col-span-6">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Interior surface standard
          </span>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Application Process for Interior Surface
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Every interior wall follows our 5-stage preparation and painting sequence for a smooth,
            even, and long-lasting finish.
          </p>

          <ol className="mt-8 space-y-3">
            {interiorSteps.map((step, i) => (
              <li
                key={step}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4 shadow-soft transition-all duration-300 hover:translate-x-1 hover:border-primary/40"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-paint font-display text-sm font-extrabold text-primary-foreground shadow-paint">
                  {i + 1}
                </span>
                <span className="font-display text-base font-bold text-foreground sm:text-lg">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="reveal relative lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
            <img
              src={interiorImg}
              alt="Cleanly finished interior room painted using Janvi Construction's 5-step surface process"
              width={1280}
              height={960}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="animate-float-soft absolute -bottom-5 right-3 max-w-[260px] rounded-2xl border border-border bg-card p-5 shadow-soft sm:-right-4">
            <ShieldCheck className="size-7 text-primary" />
            <p className="mt-2.5 font-display text-base font-bold leading-tight">
              5-Stage Coating System
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Sanding, 2 coats putty, dual primer coats &amp; 2 topcoat layers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
