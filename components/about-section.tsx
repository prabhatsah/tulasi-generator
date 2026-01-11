import { CheckCircle } from "lucide-react"

const features = [
  "Wide range of generator capacity (1 kVA - 500 kVA)",
  "Silent & noise-controlled DG sets available",
  "Short-term and long-term rental options",
  "Quick response and 24/7 support",
  "Serving all districts of Odisha",
  "Professional installation and maintenance",
]

export function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="/silent-generator.png"
              alt="Industrial Generator - Tulasi Generator Hub"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              About <span className="text-primary">Tulasi Generator Hub</span>
            </h2>

            <p className="text-muted-foreground leading-relaxed">
              Tulasi Generator Hub is a leading generator and silent DG set rental service provider based in
              Bhubaneswar, serving all over Odisha. With years of experience in the power solutions industry, we
              understand the critical importance of reliable power backup for your business operations, events, and
              construction projects.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Whether you need a generator for a wedding, corporate event, industrial project, or emergency power
              backup, we have the right solution for you. Our fleet includes both standard generators and silent DG sets
              ranging from 1 kVA to 500 kVA capacity.
            </p>

            <ul className="space-y-3">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
