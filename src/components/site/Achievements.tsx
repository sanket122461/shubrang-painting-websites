import { Award, MapPin, Quote, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import awardImg from "@/assets/colour-merchant-award-2026.jpg";

const values = ["QUALITY", "TRUST", "EXCELLENCE"];

export function Achievements({ className }: { className?: string }) {
  return (
    <section className={cn("px-5 py-24 lg:px-8 lg:py-28", className)}>
      <div className="mx-auto max-w-7xl">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Our achievements
          </span>
          <h2 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">
            Recognition of our commitment to quality.
          </h2>
        </div>

        <div className="reveal relative mt-12 overflow-hidden rounded-[2rem] border border-border bg-ink p-8 text-ink-foreground shadow-soft sm:p-12">
          <div className="absolute -right-20 -top-20 size-72 rounded-full bg-primary/25 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 size-64 rounded-full bg-sage/20 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary-glow">
                <Trophy className="size-3.5" /> A proud milestone
              </span>

              <h3 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                Colour Merchant Club Awards – West Region
              </h3>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-paint px-4 py-1.5 text-sm font-bold text-primary-foreground shadow-paint">
                <MapPin className="size-4" />
                Vietnam 2026
              </div>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-foreground/80 sm:text-lg">
                We are proud to be recognised by{" "}
                <strong className="font-semibold text-ink-foreground">Dulux / JSW</strong> for our
                consistent quality, professional execution and commitment to customer satisfaction.
              </p>

              <div className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-ink-foreground/15 bg-ink-foreground/5 px-4 py-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-paint text-primary-foreground shadow-paint">
                  <Award className="size-5" />
                </span>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-glow">
                    Recognised by
                  </div>
                  <div className="font-display text-base font-bold">
                    Dulux / JSW · West Region
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-3xl border border-ink-foreground/15 bg-ink-foreground/5 shadow-soft">
                <img
                  src={awardImg}
                  alt="Janvi Construction receiving the Colour Merchant Club Awards – West Region in Vietnam 2026"
                  width={682}
                  height={728}
                  loading="lazy"
                  className="aspect-[5/4] w-full object-cover object-[50%_38%]"
                />
                <figcaption className="flex items-center justify-between gap-3 border-t border-ink-foreground/10 px-5 py-3 text-xs font-medium text-ink-foreground/80">
                  <span>Janvi Construction on stage</span>
                  <span className="font-semibold text-primary-glow">
                    Colour Merchant Club Awards · 2026
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="relative mt-10 flex flex-col items-center justify-between gap-4 border-t border-ink-foreground/15 pt-8 text-center lg:flex-row lg:text-left">
            <p className="flex items-center gap-2.5 font-display text-lg font-bold italic text-ink-foreground sm:text-xl">
              <Quote className="hidden size-5 shrink-0 text-primary-glow sm:inline" />
              “Quality Work Today... Brighter Communities Tomorrow.”
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-bold tracking-[0.2em] text-primary-glow sm:text-sm">
              {values.map((v, i) => (
                <li key={v} className="flex items-center gap-4">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-ink-foreground/30">
                      •
                    </span>
                  )}
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
