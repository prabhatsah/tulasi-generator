import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { CTASection } from "@/components/cta-section"
import { MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Generator Rental Service Areas in Odisha | Bhubaneswar, Cuttack, Puri | Tulasi Generator Hub",
  description:
    "Generator and DG set rental services available in Bhubaneswar, Cuttack, Puri, Rourkela, Sambalpur, Berhampur, and all over Odisha. Contact for quick delivery.",
}

const majorCities = [
  {
    name: "Bhubaneswar",
    description:
      "Our headquarters and primary service center. Same-day delivery available for all generator requirements.",
    highlight: true,
  },
  {
    name: "Cuttack",
    description: "Quick service and delivery for the Silver City. Wide range of generators available.",
    highlight: true,
  },
  {
    name: "Puri",
    description: "Generator rental services for the holy city. Perfect for hotels, events, and pilgrim facilities.",
    highlight: true,
  },
  {
    name: "Rourkela",
    description: "Industrial generator solutions for the Steel City. High-capacity units available.",
    highlight: false,
  },
  {
    name: "Sambalpur",
    description: "Serving western Odisha with reliable power solutions for industrial and commercial needs.",
    highlight: false,
  },
  {
    name: "Berhampur",
    description: "Complete generator rental services for South Odisha. Events, industrial, and commercial use.",
    highlight: false,
  },
]

const otherAreas = [
  "Balasore",
  "Bhadrak",
  "Jajpur",
  "Kendrapara",
  "Jagatsinghpur",
  "Khordha",
  "Nayagarh",
  "Angul",
  "Dhenkanal",
  "Keonjhar",
  "Mayurbhanj",
  "Sundargarh",
  "Jharsuguda",
  "Bargarh",
  "Bolangir",
  "Kalahandi",
  "Koraput",
  "Rayagada",
  "Ganjam",
  "Gajapati",
]

export default function ServiceAreasPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-secondary text-secondary-foreground py-16 md:py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Service Areas in <span className="text-accent">Odisha</span>
            </h1>
            <p className="text-secondary-foreground/80 max-w-2xl mx-auto text-lg">
              Generator rental services available across all districts of Odisha. Quick delivery and professional
              support wherever you are.
            </p>
          </div>
        </section>

        {/* Major Cities */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Major <span className="text-primary">Service Locations</span>
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {majorCities.map((city, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-2xl border ${
                    city.highlight ? "bg-primary/5 border-primary/20" : "bg-card border-border"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        city.highlight ? "bg-primary/10" : "bg-muted"
                      }`}
                    >
                      <MapPin className={`h-5 w-5 ${city.highlight ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{city.name}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">{city.description}</p>
                  <Button asChild variant="outline" size="sm" className="w-full bg-transparent">
                    <a href="tel:7205128516" className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Book in {city.name}
                    </a>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Other Districts */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground mb-4 text-center">
              We Also Serve <span className="text-primary">These Districts</span>
            </h2>
            <p className="text-muted-foreground text-center mb-10 max-w-2xl mx-auto">
              Our generator rental services extend to all districts of Odisha. Contact us for availability and delivery
              timelines.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {otherAreas.map((area, index) => (
                <div key={index} className="flex items-center gap-2 bg-card px-4 py-2 rounded-full shadow-sm">
                  <MapPin className="h-3 w-3 text-primary" />
                  <span className="text-sm font-medium text-foreground">{area}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full">
                <MapPin className="h-5 w-5" />
                <span className="font-medium">+ All Other Areas in Odisha</span>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Our <span className="text-primary">Location</span>
            </h2>

            <div className="max-w-4xl mx-auto">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d239487.18713462918!2d85.66831553368453!3d20.300807839495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909d2d5170aa5%3A0xfc580e2b68b33fa8!2sBhubaneswar%2C%20Odisha!5e0!3m2!1sen!2sin!4v1704067200000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Tulasi Generator Hub Location - Bhubaneswar, Odisha"
                ></iframe>
              </div>
              <p className="text-center text-muted-foreground mt-4">
                Office Location: Bhubaneswar, Odisha | Serving All Over Odisha
              </p>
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
