import Link from "next/link"
import { Zap, Volume2, Factory, PartyPopper, HardHat, AlertTriangle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: Zap,
    title: "Generator on Rent",
    description: "Standard generators available for all power requirements from 1 kVA to 500 kVA capacity.",
  },
  {
    icon: Volume2,
    title: "Silent DG Set on Rent",
    description: "Noise-controlled silent DG sets perfect for events, offices, and noise-sensitive areas.",
  },
  {
    icon: Factory,
    title: "Industrial Generator Rental",
    description: "High-capacity generators for manufacturing units, factories, and industrial operations.",
  },
  {
    icon: PartyPopper,
    title: "Event Generator Rental",
    description: "Reliable power solutions for weddings, concerts, exhibitions, and corporate events.",
  },
  {
    icon: HardHat,
    title: "Construction Site Generator",
    description: "Durable generators for construction sites and infrastructure projects.",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Power Backup",
    description: "Quick deployment generators for emergency situations and power outages.",
  },
]

export function ServicesPreview() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive generator rental solutions for every power need across Odisha
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="bg-card hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">{service.description}</p>
                <Button asChild variant="outline" size="sm" className="w-full bg-transparent">
                  <a href="tel:7205128516" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Call for Availability
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button asChild size="lg">
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
