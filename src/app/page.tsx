import Hero from "@/components/sections/Hero";
import Vision from "@/components/sections/Vision";
import FloatingText from "@/components/motion/effects/FloatingText";
import HorizontalAwards from "@/components/sections/HorizontalAwards";
import FeaturedWorks from "@/components/sections/FeaturedWorks";
import ThemeZone from "@/components/motion/system/ThemeZone";

export default function Home() {
  return (
    <>
      <ThemeZone theme="white" className="bg-black">
        <Hero />
      </ThemeZone>

      <ThemeZone theme="linen" className="py-32">
        <FloatingText text="Architecture · Design · Craft" direction="left" speed={0.4} />
        <FeaturedWorks />
        <HorizontalAwards />
      </ThemeZone>

      <ThemeZone theme="charcoal" className="py-32">
        <FloatingText text="Spaces That Breathe" direction="right" speed={0.3} />
        <Vision />
      </ThemeZone>
    </>
  );
}
