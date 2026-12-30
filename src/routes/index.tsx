import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { Stats } from "@/components/site/Stats";
import { ServicesPreview } from "@/components/site/Services";
import { WhyUs } from "@/components/site/WhyUs";
import { Credentials } from "@/components/site/Credentials";
import { TrackRecord } from "@/components/site/TrackRecord";
import { TeamStrength } from "@/components/site/TeamStrength";
import { SocietyServices } from "@/components/site/SocietyServices";
import { Achievements } from "@/components/site/Achievements";
import { TestimonialsPreview } from "@/components/site/Testimonials";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Janvi Construction — Society & Building Painting, Waterproofing & Repairs" },
      {
        name: "description",
        content:
          "Exterior and interior painting, waterproofing and repairs for housing societies, apartments and commercial buildings. Free site visit & fixed quotes.",
      },
      { property: "og:title", content: "Janvi Construction — Your society, beautifully repainted" },
      {
        property: "og:description",
        content:
          "Established in 2015 — trusted by 50+ housing societies in Pune with 125+ lakh sq. ft. painted and up to 7-year warranty.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesPreview />
      <WhyUs />
      <Credentials />
      <TrackRecord />
      <TeamStrength />
      <SocietyServices />
      <Achievements className="pb-0 lg:pb-0" />
      <TestimonialsPreview />
      <CtaBand />
    </>
  );
}
