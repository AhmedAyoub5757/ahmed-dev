import HelixRibbonHero from "@/components/ui/helix-ribbon-hero";
import { CapabilityRows } from "@/components/CapabilityRows";
import { SelectedWorkExplorer } from "@/components/SelectedWorkExplorer";
import { ActivitySkyline } from "@/components/ActivitySkyline";
import { getGithubContributions } from "@/lib/github";
import { ToolsWheelSection } from "@/components/ToolsWheelSection"
import { WritingRail } from "@/components/WritingRail"
import { Footer } from "@/components/Footer"

export default async function Home() {
  const contributions = await getGithubContributions("AhmedAyoub5757");

  return (
    <>
      <HelixRibbonHero />
      <CapabilityRows />
      <SelectedWorkExplorer />
      <ActivitySkyline data={contributions ?? undefined} />
      <ToolsWheelSection />
      <WritingRail />
      <Footer />
    </>
  );
}
