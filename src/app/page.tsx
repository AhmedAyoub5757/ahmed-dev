import HelixRibbonHero from "@/components/ui/helix-ribbon-hero";
import { ServicesStory } from "@/components/ServicesStory";
import { SelectedWorkExplorer } from "@/components/SelectedWorkExplorer";
import { CardTunnelSection } from "@/components/CardTunnelSection";
import { HowIShip } from "@/components/HowIShip";
import { ToolsWheelSection } from "@/components/ToolsWheelSection";
import { ActivitySkyline } from "@/components/ActivitySkyline";
import { getGithubContributions } from "@/lib/github";
import { WritingStory } from "@/components/WritingStory";
import { CtaSection } from "@/components/CtaSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default async function Home() {
  const contributions = await getGithubContributions("AhmedAyoub5757");

  return (
    <>
      <HelixRibbonHero
        background="#e8ebf3"
        foreground="var(--color-ink)"
      />
      <ServicesStory />
      <SelectedWorkExplorer />
      <CardTunnelSection />
      <HowIShip />
      <ToolsWheelSection />
      <ActivitySkyline data={contributions ?? undefined} />
      <WritingStory />
      <CtaSection />
      <ContactSection />
      <Footer />
    </>
  );
}
