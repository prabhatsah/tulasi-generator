import { Shield, Clock, Truck, Award, Volume2, Headphones } from "lucide-react"

const reasons = [
  {
    icon: Award,
    title: "Experienced Provider",
    description: "Years of expertise in delivering reliable power solutions across Odisha.",
  },
  {
    icon: Truck,
    title: "Wide Range of Capacity",
    description: "Generators from 1 kVA to 500 kVA to meet every power requirement.",
  },
  {
    icon: Volume2,
    title: "Silent DG Sets",
    description: "Noise-controlled generators perfect for events and sensitive areas.",
  },
  {
    icon: Clock,
    title: "Quick Response",
    description: "Fast deployment and timely delivery to your location in Odisha.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer support for emergency situations.",
  },
  {
    icon: Shield,
    title: "Trusted Service",
    description: "Reliable and professional rental service trusted by businesses across Odisha.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose <span className="text-primary">Tulasi Generator Hub</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We are committed to providing the best generator rental experience in Odisha
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="flex gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <reason.icon className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">{reason.title}</h3>
                <p className="text-muted-foreground text-sm">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
