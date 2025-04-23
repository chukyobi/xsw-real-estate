import { LandingHero } from "@/components/landing/hero"
import { FeaturedProperties } from "@/components/landing/featured-properties"
import { AboutSection } from "@/components/landing/about-section"
import { VideoSection } from "@/components/landing/video-section"
import { StatsSection } from "@/components/landing/stats-section"
import { PartnersSection } from "@/components/landing/partners-section"
import { CtaSection } from "@/components/landing/cta-section"
import { PropertiesOnPromo } from "@/components/landing/properties-on-promo"
import { MainNavigation } from "@/components/navigation/main-navigation"
import { MainFooter } from "@/components/navigation/main-footer"

export function MainWebsite() {
  return (
    <div className="flex min-h-screen flex-col">
      <MainNavigation />
      <main className="flex-1">
        <LandingHero />
        <PropertiesOnPromo />
        <AboutSection />
        <VideoSection />
        <FeaturedProperties />
        <StatsSection />
        <PartnersSection />
        <CtaSection />
      </main>
      <MainFooter />
    </div>
  )
}
