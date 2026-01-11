import { Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Need a Generator on Rent?</h2>
        <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
          Get in touch with us today for the best generator rental services in Odisha. We offer competitive rates and
          quick delivery.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <a href="tel:7205128516" className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Call: 7205128516
            </a>
          </Button>
          <Button asChild size="lg" className="bg-green-600 hover:bg-green-700 text-white">
            <a
              href="https://wa.me/917205128516?text=Hi%2C%20I%20need%20a%20generator%20on%20rent"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp Now
            </a>
          </Button>
        </div>

        <p className="mt-6 text-primary-foreground/60 text-sm">
          Or call our alternate number:{" "}
          <a href="tel:9583866555" className="underline hover:no-underline">
            9583866555
          </a>
        </p>
      </div>
    </section>
  )
}
