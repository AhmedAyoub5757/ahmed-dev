import HelixRibbonHero from "@/components/ui/helix-ribbon-hero";
import { ServicesStory } from "@/components/ServicesStory"
import { HowIShip } from "@/components/HowIShip"
import { CardTunnelSection } from "@/components/CardTunnelSection";
import { SelectedWorkExplorer } from "@/components/SelectedWorkExplorer";
import { ActivitySkyline } from "@/components/ActivitySkyline";
import { getGithubContributions } from "@/lib/github";
import { ToolsWheelSection } from "@/components/ToolsWheelSection"
// import { WritingStory } from "@/components/WritingStory"
import { Footer } from "@/components/Footer"

export default async function Home() {
  const contributions = await getGithubContributions("AhmedAyoub5757");

  return (
    <>
      <HelixRibbonHero
        background="#e8ebf3"
        foreground="var(--color-ink)"
      />
      <ServicesStory />
      <HowIShip />
      <SelectedWorkExplorer />
      <CardTunnelSection />
      <ActivitySkyline data={contributions ?? undefined} />
      <ToolsWheelSection />
      {/* <WritingStory /> */}
      <Footer />
    </>
  );
}
