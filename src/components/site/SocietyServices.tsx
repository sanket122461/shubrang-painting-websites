import { useState } from "react";
import {
  Calculator,
  Hammer,
  HardHat,
  Layers,
  Palette,
  Users,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { business } from "./business";

const societyServices = [
  {
    icon: Wrench,
    title: "Technical Support",
    detail: "On-site wall diagnostics, moisture checks & coating specs.",
  },
  {
    icon: Palette,
    title: "Colour Guidance",
    detail: "Shade palettes & sample wall patches for easy selection.",
  },
  {
    icon: Hammer,
    title: "Pre Painting Repairing",
    detail: "Crack filling, plaster repair & waterproofing preparation.",
  },
  {
    icon: Users,
    title: "Professional Team Work",
    detail: "Dedicated supervisor & smooth daily wing-wise coordination.",
  },
  {
    icon: Calculator,
    title: "Budget Estimation",
    detail: "Clear, itemised quotes ready for AGM committee approval.",
  },
  {
    icon: Layers,
    title: "Product Demos",
    detail: "Live finish & texture demos using sealed branded paints.",
  },
  {
    icon: HardHat,
    title: "Trained Painters",
    detail: "100+ skilled applicators following strict site safety gear.",
  },
];

const CENTER_X = 390;
const CENTER_Y = 340;
const RADIUS = 255;

export function SocietyServices({ className }: { className?: string }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem = activeIndex !== null ? societyServices[activeIndex] : null;

  return (
    <section className={cn("bg-secondary px-5 py-24 lg:px-8 lg:py-28", className)}>
      <div className="mx-auto max-w-7xl">
        <div className="reveal mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Society care cycle
          </span>
          <h2 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">
            Services Provided to Societies
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From technical inspection and budget estimation to trained execution — one coordinated
            workflow built for housing societies.
          </p>
        </div>

        {/* Desktop circular workflow matching the 7-point society care cycle */}
        <div className="reveal relative mx-auto mt-14 hidden h-[680px] w-[780px] lg:block">
          <svg
            viewBox="0 0 780 680"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full"
          >
            <circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r={RADIUS}
              fill="none"
              className="stroke-border"
              strokeWidth="2"
              strokeDasharray="7 7"
            />
            {societyServices.map((s, i) => {
              const midAngleDeg = -90 + ((i + 0.5) * 360) / societyServices.length;
              const rad = (midAngleDeg * Math.PI) / 180;
              const ax = CENTER_X + RADIUS * Math.cos(rad);
              const ay = CENTER_Y + RADIUS * Math.sin(rad);
              const rot = midAngleDeg + 90;
              return (
                <g key={s.title} transform={`translate(${ax}, ${ay}) rotate(${rot})`}>
                  <circle r="13" className="fill-card stroke-border" strokeWidth="1.5" />
                  <path
                    d="M -3.5 -4.5 L 3.5 0 L -3.5 4.5"
                    fill="none"
                    className="stroke-primary"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              );
            })}
          </svg>

          {/* Center Janvi Construction hub */}
          <div className="absolute left-1/2 top-1/2 z-10 flex size-52 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 border-card bg-ink p-6 text-center text-ink-foreground shadow-soft transition-all duration-300">
            <span className="grid size-11 place-items-center rounded-xl bg-gradient-paint text-primary-foreground shadow-paint">
              <svg viewBox="0 0 64 64" aria-hidden="true" className="size-7">
                <path
                  d="M17 20.5 L32 10.5 L47 20.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M40 28 V41 A8.5 8.5 0 0 1 23 42.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <div className="mt-2.5 font-display text-lg font-extrabold leading-tight">
              {business.name}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-foreground/75">
              {activeItem
                ? activeItem.detail
                : "Complete end-to-end society painting & repairing support."}
            </p>
          </div>

          {societyServices.map((s, i) => {
            const angleDeg = -90 + (i * 360) / societyServices.length;
            const rad = (angleDeg * Math.PI) / 180;
            const x = CENTER_X + RADIUS * Math.cos(rad);
            const y = CENTER_Y + RADIUS * Math.sin(rad);
            const isActive = activeIndex === i;

            return (
              <div
                key={s.title}
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
                style={{ left: `${x}px`, top: `${y}px` }}
                className={cn(
                  "absolute z-10 w-48 -translate-x-1/2 -translate-y-1/2 rounded-2xl border bg-card p-4 shadow-soft transition-all duration-300",
                  isActive
                    ? "-translate-y-[calc(50%+4px)] border-primary shadow-paint"
                    : "border-border hover:border-primary/50",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-paint text-primary-foreground shadow-paint">
                    <s.icon className="size-4" />
                  </span>
                  <span className="text-xs font-bold tracking-wider text-muted-foreground">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-sm font-bold leading-snug">{s.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.detail}</p>
              </div>
            );
          })}
        </div>

        {/* Mobile & tablet responsive grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:hidden">
          <div className="reveal flex items-center gap-4 rounded-2xl bg-ink p-5 text-ink-foreground shadow-soft sm:col-span-2">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-paint font-display text-base font-extrabold text-primary-foreground shadow-paint">
              J
            </span>
            <div>
              <div className="font-display text-lg font-bold">{business.name}</div>
              <p className="text-xs text-ink-foreground/75">
                Complete 7-point society painting &amp; repairing care cycle
              </p>
            </div>
          </div>

          {societyServices.map((s, i) => (
            <div
              key={s.title}
              className="reveal flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft"
              style={{ transitionDelay: `${(i % 2) * 0.08}s` }}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-paint text-primary-foreground shadow-paint">
                <s.icon className="size-5" />
              </span>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  0{i + 1}
                </span>
                <h3 className="font-display text-base font-bold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
