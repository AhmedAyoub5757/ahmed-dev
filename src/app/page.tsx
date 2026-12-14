import HelixRibbonHero from "@/components/ui/helix-ribbon-hero"
import { CapabilityRows } from "@/components/CapabilityRows"
import { SelectedWorkExplorer } from "@/components/SelectedWorkExplorer"

export default function Home() {
  return (
    <>
      <HelixRibbonHero />
      <CapabilityRows />
      <SelectedWorkExplorer />
      {/* Inline contact form comes next */}
    </>
  )
}