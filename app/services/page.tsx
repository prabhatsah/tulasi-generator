import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { CTASection } from "@/components/cta-section"
import { Zap, Volume2, Factory, PartyPopper, HardHat, AlertTriangle, Phone, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Generator Rental Services in Odisha | Silent DG Set | Tulasi Generator Hub",
  description:
    "Professional generator rental services in Odisha. Silent DG sets, industrial generators, event generators, and emergency power backup solutions from 1 kVA to 500 kVA.",
}

const services = [
  {
    icon: Zap,
    title: "Generator on Rent",
    description:
      "Standard generators available for all power requirements. Our fleet includes a wide range of capacities from 5 kVA to 500 kVA to meet any power demand.",
    features: [
      "Multiple capacity options",
      "Fuel-efficient models",
      "Regular maintenance included",
      "Flexible rental periods",
    ],
    image: "/heavy-generator.png",
  },
  {
    icon: Volume2,
    title: "Silent DG Set on Rent",
    description:
      "Noise-controlled silent DG sets perfect for events, offices, hospitals, and other noise-sensitive areas. Experience uninterrupted power without the noise.",
    features: [
      "Low noise operation",
      "Perfect for events & offices",
      "Environment friendly",
      "Multiple capacity options",
    ],
    image: "/silent-generator.png",
  },
  {
    icon: Factory,
    title: "Industrial Generator Rental",
    description:
      "Medium to high-capacity generators designed for small manufacturing units, factories, and commercial operations requiring reliable continuous power up to 500 kVA.",
    features: [
      "Up to 500 kVA capacity",
      "Continuous operation capability",
      "Technical support included",
      "Long-term rental options",
    ],
    image: "/medium-industrial-generator-250kva-outside-small-f.jpg",
  },
  {
    icon: PartyPopper,
    title: "Event Generator Rental",
    description:
      "Reliable power solutions for weddings, concerts, exhibitions, corporate events, and social gatherings. Keep your event running smoothly.",
    features: ["Silent operation models", "Quick setup & removal", "24/7 event support", "Backup units available"],
    image: "/generator-at-indian-wedding-event-tent-outdoor-fun.jpg",
  },
  {
    icon: HardHat,
    title: "Construction Site Generator",
    description:
      "Durable and rugged generators perfect for construction sites, infrastructure projects, and outdoor work locations.",
    features: [
      "Rugged & durable units",
      "Mobile-friendly design",
      "Multiple capacity options",
      "On-site support available",
    ],
    image: "/portable-generator-at-indian-construction-site-bui.jpg",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Power Backup",
    description:
      "Quick deployment generators for emergency situations, power outages, and critical backup requirements. Available 24/7.",
    features: ["Rapid deployment", "24/7 availability", "Emergency support team", "Immediate response"],
    image: "/emergency-backup-generator-power-outage-indian-sho.jpg",
  },
]

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-secondary text-secondary-foreground py-16 md:py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-accent">Services</span>
            </h1>
            <p className="text-secondary-foreground/80 max-w-2xl mx-auto text-lg">
              Comprehensive generator rental solutions for every power need across Odisha. From events to industrial
              operations, we have you covered.
            </p>
          </div>
        </section>

        {/* Services List */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="space-y-12">
              {services.map((service, index) => (
                <div
                  key={index}
                  className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
                >
                  <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                        <service.icon className="h-7 w-7 text-primary" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-foreground">{service.title}</h2>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                          <span className="text-foreground text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button asChild className="w-full sm:w-auto">
                      <a href="tel:7205128516" className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        Call Now for Availability
                      </a>
                    </Button>
                  </div>

                  <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={`${service.title} in Odisha`}
                      className="rounded-2xl shadow-lg w-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
