import Hero from "@/components/modules/Hero";
import Vision from "@/components/modules/Vision";
import FloatingText from "@/components/motion/FloatingText";
import HorizontalAwards from "@/components/modules/HorizontalAwards";
import FeaturedWorks from "../components/modules/FeaturedWorks";
import ThemeZone from "@/components/motion/ThemeZone";

export default function Home() {
  return (
    <main>
      <ThemeZone theme="white">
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
    </main>
  );
}
