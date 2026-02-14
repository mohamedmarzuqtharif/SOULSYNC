import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { ExperiencePreview } from "@/components/experience-preview"
import { LoveQuotes } from "@/components/love-quotes"
import { CtaSection } from "@/components/cta-section"
import { SiteFooter } from "@/components/site-footer"
import { FloatingHearts } from "@/components/floating-hearts"

export default function Page() {
  return (
    <>
      <FloatingHearts />
      <SiteHeader />
      <main>
        <HeroSection />
        <div id="features">
          <FeaturesSection />
        </div>
        <div id="experience">
          <ExperiencePreview />
        </div>
        <div id="quotes">
          <LoveQuotes />
        </div>
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  )
}
