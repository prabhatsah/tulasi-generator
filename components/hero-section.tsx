import { Phone, MessageCircle, Zap, Volume2, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative bg-secondary text-secondary-foreground overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 border border-accent rounded-full" />
        <div className="absolute bottom-10 right-20 w-96 h-96 border border-primary rounded-full" />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-medium">
              <Zap className="h-4 w-4" />
              Trusted Power Solutions in Odisha
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Generator & Silent DG Set on Rent in <span className="text-accent">Odisha</span>
            </h1>

            <p className="text-xl text-secondary-foreground/80 leading-relaxed">
              Reliable Power Backup Solutions from <strong>1 kVA to 500 kVA</strong>. Short-term and long-term rental options available across all of
              Odisha.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <a href="tel:7205128516" className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
              </Button>
              <Button asChild size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                <a
                  href="https://wa.me/919583866555?text=Hi%2C%20I%20need%20a%20generator%20on%20rent"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp Now
                </a>
              </Button>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="flex items-center gap-2">
                <Volume2 className="h-5 w-5 text-accent" />
                <span className="text-sm">Silent DG Available</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-accent" />
                <span className="text-sm">All Odisha Service</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-accent" />
                <span className="text-sm">Emergency Support</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-accent" />
                <span className="text-sm">1 kVA - 500 kVA</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className=" rounded-2xl overflow-hidden bg-primary/20 flex items-center justify-center">
              <img
                // src="/industrial-diesel-generator-power-equipment.jpg"
                src="/heavy-generator.png"
                alt="Industrial Generator for Rent in Odisha"
                className="object-contain"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-4 -left-4 bg-card text-card-foreground p-4 rounded-xl shadow-lg">
              <p className="text-2xl font-bold text-primary">10+</p>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
