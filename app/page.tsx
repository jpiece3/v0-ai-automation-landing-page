import { HeroSection } from "@/components/hero-section"
import { WhatYouGetSection } from "@/components/what-you-get-section"
import { ExamplesSection } from "@/components/examples-section"
import { ToolsBanner } from "@/components/tools-banner"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white tech-grid">
      <HeroSection />
      <WhatYouGetSection />
      <ExamplesSection />
      <ToolsBanner />
      <Footer />
    </main>
  )
}
