import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand, MapPin } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import societyPhase2Img from "@/assets/projects/society-phase-2.jpg";
import builderTowersImg from "@/assets/projects/builder-towers.jpg";
import highriseGreyYellowImg from "@/assets/projects/highrise-grey-yellow.jpg";
import clubhouseTowerImg from "@/assets/projects/clubhouse-tower.png";
import societyCourtyard1Img from "@/assets/projects/society-courtyard-1.png";
import societyCourtyard2Img from "@/assets/projects/society-courtyard-2.png";
import krsnaKunjImg from "@/assets/projects/krsna-kunj.png";
import saiGaneshViharImg from "@/assets/projects/sai-ganesh-vihar.jpg";
import sarthiSwapnaAImg from "@/assets/projects/sarthi-swapna-phase-2-a.jpg";
import sarthiSwapnaBImg from "@/assets/projects/sarthi-swapna-phase-2-b.png";
import highriseBurgundyImg from "@/assets/projects/highrise-burgundy.jpg";
import curvedSocietyAerialImg from "@/assets/projects/curved-society-aerial.jpg";
import commercialImg from "@/assets/commercial-building.jpg";
import interiorImg from "@/assets/interior-painting.jpg";
import waterImg from "@/assets/waterproofing.jpg";

type Category =
  | "Exterior Repainting"
  | "Builder Project"
  | "Commercial"
  | "Interior"
  | "Waterproofing";

type Project = {
  img: string;
  w: number;
  h: number;
  title: string;
  place: string;
  meta: string;
  cat: Category;
};

const projects: Project[] = [
  {
    img: societyPhase2Img,
    w: 1453,
    h: 830,
    title: "Residential Society — Phase II",
    place: "Pune",
    meta: "Multi-wing society · cream & taupe finish",
    cat: "Exterior Repainting",
  },
  {
    img: krsnaKunjImg,
    w: 602,
    h: 800,
    title: "Krsna Kunj",
    place: "Pune",
    meta: "Beige & espresso exterior repainting",
    cat: "Exterior Repainting",
  },
  {
    img: builderTowersImg,
    w: 1299,
    h: 827,
    title: "Multi-Tower Residential Complex",
    place: "Pune",
    meta: "Builder project · fresh exterior coats",
    cat: "Builder Project",
  },
  {
    img: highriseGreyYellowImg,
    w: 1125,
    h: 813,
    title: "High-Rise Residential Tower",
    place: "Pune",
    meta: "13 floors · charcoal & mustard finish",
    cat: "Exterior Repainting",
  },
  {
    img: sarthiSwapnaAImg,
    w: 485,
    h: 643,
    title: "Sarthi Swapna Phase II",
    place: "Pune",
    meta: "Front elevation & balcony restoration",
    cat: "Exterior Repainting",
  },
  {
    img: saiGaneshViharImg,
    w: 908,
    h: 681,
    title: "Sai Ganesh Vihar",
    place: "Pune",
    meta: "Ivory & olive-sage society repainting",
    cat: "Exterior Repainting",
  },
  {
    img: clubhouseTowerImg,
    w: 945,
    h: 836,
    title: "Modern Tower & Clubhouse",
    place: "Pune",
    meta: "High-rise & glass pavilion exterior",
    cat: "Builder Project",
  },
  {
    img: highriseBurgundyImg,
    w: 600,
    h: 800,
    title: "12-Storey Residential Tower",
    place: "Pune",
    meta: "Blush & burgundy vertical fin finish",
    cat: "Exterior Repainting",
  },
  {
    img: societyCourtyard1Img,
    w: 1122,
    h: 733,
    title: "Residential Society & Row Wings",
    place: "Pune",
    meta: "Society buildings & compound repainting",
    cat: "Exterior Repainting",
  },
  {
    img: curvedSocietyAerialImg,
    w: 800,
    h: 800,
    title: "Curved Multi-Wing Society",
    place: "Pune",
    meta: "Full complex & courtyard painting",
    cat: "Exterior Repainting",
  },
  {
    img: societyCourtyard2Img,
    w: 1084,
    h: 770,
    title: "Landscaped Society Complex",
    place: "Pune",
    meta: "Full exterior & stilt parking finish",
    cat: "Exterior Repainting",
  },
  {
    img: sarthiSwapnaBImg,
    w: 721,
    h: 709,
    title: "Sarthi Swapna Phase II — Rear Wing",
    place: "Pune",
    meta: "Complete wing & compound repainting",
    cat: "Exterior Repainting",
  },
  {
    img: commercialImg,
    w: 1024,
    h: 1024,
    title: "Commercial Office Block",
    place: "Pune",
    meta: "Facade painting · night-shift execution",
    cat: "Commercial",
  },
  {
    img: interiorImg,
    w: 1280,
    h: 960,
    title: "Residential Interior Finish",
    place: "Pune",
    meta: "Low-odour washable interior emulsion",
    cat: "Interior",
  },
  {
    img: waterImg,
    w: 1280,
    h: 960,
    title: "Terrace Chemical Waterproofing",
    place: "Pune",
    meta: "Elastomeric membrane · leak proofing",
    cat: "Waterproofing",
  },
];

const filters = [
  "All",
  "Exterior Repainting",
  "Builder Project",
  "Commercial",
  "Interior",
  "Waterproofing",
] as const;

export function Gallery() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const shown = projects.filter((p) => active === "All" || p.cat === active);
  const selected = selectedIndex !== null ? shown[selectedIndex] : null;

  const handleFilterChange = (filter: (typeof filters)[number]) => {
    setActive(filter);
    setSelectedIndex(null);
  };

  const showPrev = () =>
    setSelectedIndex((idx) => (idx === null ? null : (idx - 1 + shown.length) % shown.length));

  const showNext = () =>
    setSelectedIndex((idx) => (idx === null ? null : (idx + 1) % shown.length));

  return (
    <section className="px-5 pb-24 lg:px-8 lg:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Completed work gallery
            </span>
            <h2 className="mt-2 text-4xl font-extrabold leading-tight sm:text-5xl">
              Recent projects
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => handleFilterChange(f)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                  active === f
                    ? "border-primary bg-primary text-primary-foreground shadow-paint"
                    : "border-border bg-card hover:border-primary/50",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {shown.map((p, idx) => (
            <figure
              key={p.title}
              className="animate-rise group break-inside-avoid overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View ${p.title} full photo`}
                className="relative block w-full cursor-pointer overflow-hidden bg-muted text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-on-image/90 px-3 py-1 text-xs font-semibold text-ink shadow-sm backdrop-blur-sm">
                  {p.cat}
                </span>
                <span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-ink/70 text-on-image opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="size-4" />
                </span>
              </button>
              <figcaption className="p-5">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  {p.meta}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold leading-snug text-foreground">
                  {p.title}
                </h3>
                <span className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-3.5 shrink-0 text-primary" /> {p.place}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelectedIndex(null)}>
          <DialogContent className="max-w-4xl border-border bg-card p-3 sm:rounded-3xl sm:p-5">
            {selected && (
              <div>
                <div className="relative overflow-hidden rounded-2xl bg-ink/5">
                  <img
                    src={selected.img}
                    alt={selected.title}
                    width={selected.w}
                    height={selected.h}
                    className="max-h-[75vh] w-full object-contain"
                  />
                  {shown.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={showPrev}
                        aria-label="Previous project"
                        className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-ink/75 text-on-image backdrop-blur-sm transition-colors hover:bg-ink"
                      >
                        <ChevronLeft className="size-5" />
                      </button>
                      <button
                        type="button"
                        onClick={showNext}
                        aria-label="Next project"
                        className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-ink/75 text-on-image backdrop-blur-sm transition-colors hover:bg-ink"
                      >
                        <ChevronRight className="size-5" />
                      </button>
                    </>
                  )}
                </div>
                <div className="mt-4 flex flex-col justify-between gap-2 px-1 sm:flex-row sm:items-center">
                  <div>
                    <DialogTitle className="font-display text-xl font-bold">
                      {selected.title}
                    </DialogTitle>
                    <DialogDescription className="mt-1">
                      {selected.meta} · {selected.place}
                    </DialogDescription>
                  </div>
                  <span className="inline-flex w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                    {selected.cat}
                  </span>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
