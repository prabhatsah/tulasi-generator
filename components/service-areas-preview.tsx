import Link from "next/link"
import { MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const areas = ["Bhubaneswar", "Cuttack", "Puri", "Rourkela", "Sambalpur", "Berhampur"]

export function ServiceAreasPreview() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            We Serve All Over <span className="text-primary">Odisha</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Generator rental services available in all major cities and districts of Odisha
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {areas.map((area, index) => (
            <div key={index} className="flex items-center gap-2 bg-card px-4 py-2 rounded-full shadow-sm">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="font-medium text-foreground">{area}</span>
            </div>
          ))}
          <div className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full">
            <MapPin className="h-4 w-4" />
            <span className="font-medium">+ All Over Odisha</span>
          </div>
        </div>

        <div className="text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/service-areas">View All Service Areas</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
