import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesPreview } from "@/components/services-preview"
import { WhyChooseUs } from "@/components/why-choose-us"
import { ServiceAreasPreview } from "@/components/service-areas-preview"
import { CTASection } from "@/components/cta-section"

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesPreview />
        <WhyChooseUs />
        <ServiceAreasPreview />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
