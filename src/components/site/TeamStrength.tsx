import { HardHat, UserCheck, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { business } from "./business";

export function TeamStrength({ className }: { className?: string }) {
  return (
    <section className={cn("px-5 py-24 lg:px-8 lg:py-28", className)}>
      <div className="reveal mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft lg:grid-cols-5">
        <div className="relative flex flex-col justify-between bg-ink p-8 text-ink-foreground sm:p-12 lg:col-span-2">
          <div className="absolute -left-16 -top-16 size-64 rounded-full bg-primary/25 blur-3xl" />
          <div className="relative">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-glow">
              Leadership &amp; team
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              Led from the front. Built for scale.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-foreground/75">
              Every project is backed by direct owner oversight, experienced site supervision, and
              a large trained workforce.
            </p>
          </div>

          <div className="relative mt-8 flex items-center gap-4 rounded-2xl border border-ink-foreground/15 bg-ink-foreground/5 p-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-paint font-display text-lg font-extrabold text-primary-foreground shadow-paint">
              SR
            </span>
            <div>
              <div className="font-display text-xl font-bold">{business.owner}</div>
              <div className="text-sm font-medium text-primary-glow">Owner</div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 p-8 sm:grid-cols-2 sm:p-12 lg:col-span-3">
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-background p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="font-display text-4xl font-extrabold text-gradient-paint sm:text-5xl">
                04 Nos
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                <HardHat className="size-5" />
              </span>
            </div>
            <div className="mt-5">
              <h3 className="font-display text-lg font-bold">Total Supervisors</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Dedicated site supervisors managing daily execution, safety, and quality checks.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border bg-background p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="font-display text-4xl font-extrabold text-gradient-paint sm:text-5xl">
                100+ Nos
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                <Users className="size-5" />
              </span>
            </div>
            <div className="mt-5">
              <h3 className="font-display text-lg font-bold">Total Trained Painters</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Skilled, trained applicators experienced in society, builder, industrial &amp;
                pharma sites.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-primary/25 bg-secondary p-6 sm:col-span-2 sm:flex-row sm:items-center">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-paint text-primary-foreground shadow-paint">
              <UserCheck className="size-6" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold">
                Dedicated Supervisor for Key Account / Society
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Every housing society and key account is assigned a dedicated supervisor as a single
                point of contact for smooth coordination and timely handover.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
