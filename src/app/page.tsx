import Hero from "@/components/sections/Hero";
import Vision from "@/components/sections/Vision";
import FloatingText from "@/components/motion/effects/FloatingText";
import HorizontalAwards from "@/components/sections/HorizontalAwards";
import FeaturedWorks from "@/components/sections/FeaturedWorks";
import ThemeZone from "@/components/motion/system/ThemeZone";
import SectionHeader from "@/components/layout/SectionHeader";

export default function Home() {
  return (
    <>
      <ThemeZone theme="white" className="bg-background">
        <Hero />
      </ThemeZone>

      <ThemeZone theme="linen" className="py-24 md:py-48 bg-background">
        <SectionHeader
          index="01"
          title="Selected Folio"
          description="A curation of residential and commercial environments defined by rigorous architectural intent."
        />
        <FeaturedWorks />

        <div className="my-32">
          <FloatingText
            text="Architecture · Design · Craft"
            direction="left"
            speed={0.4}
          />
        </div>

        <SectionHeader
          index="02"
          title="Industry Recognition"
          description="Honouring the pursuit of excellence in design and craftsmanship."
        />
        <HorizontalAwards />
      </ThemeZone>

      <ThemeZone theme="charcoal" className="py-24 md:py-48 bg-background">
        <SectionHeader
          index="03"
          title="The Studio Manifesto"
          description="Exploring the relationship between atmosphere, material, and time."
        />
        <div className="mb-24">
          <FloatingText
            text="Spaces That Breathe"
            direction="right"
            speed={0.3}
          />
        </div>
        <Vision />
      </ThemeZone>
    </>
  );
}
