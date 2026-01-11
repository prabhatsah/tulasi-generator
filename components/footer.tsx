import Link from "next/link"
import { Phone, Mail, MapPin, MessageCircle, Zap } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary p-2 rounded-lg">
                <Zap className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg">Tulasi Generator Hub</span>
            </div>
            <p className="text-secondary-foreground/80 text-sm leading-relaxed">
              Your trusted partner for reliable generator and silent DG set rental services across Odisha. Powering your
              needs from 1 kVA to 500 kVA.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-secondary-foreground/80 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-secondary-foreground/80 hover:text-accent transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas"
                  className="text-secondary-foreground/80 hover:text-accent transition-colors"
                >
                  Service Areas
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-secondary-foreground/80 hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-secondary-foreground/80">Generator on Rent</li>
              <li className="text-secondary-foreground/80">Silent DG Set on Rent</li>
              <li className="text-secondary-foreground/80">Industrial Generator Rental</li>
              <li className="text-secondary-foreground/80">Event Generator Rental</li>
              <li className="text-secondary-foreground/80">Emergency Power Backup</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="tel:7205128516"
                  className="flex items-center gap-2 text-secondary-foreground/80 hover:text-accent transition-colors"
                >
                  <Phone className="h-4 w-4 text-accent" />
                  7205128516
                </a>
              </li>
              <li>
                <a
                  href="tel:9583866555"
                  className="flex items-center gap-2 text-secondary-foreground/80 hover:text-accent transition-colors"
                >
                  <Phone className="h-4 w-4 text-accent" />
                  9583866555
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/917205128516"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-secondary-foreground/80 hover:text-accent transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-green-500" />
                  WhatsApp: 7205128516
                </a>
              </li>
              <li>
                <a
                  href="mailto:akshaya76barik@gmail.com"
                  className="flex items-center gap-2 text-secondary-foreground/80 hover:text-accent transition-colors"
                >
                  <Mail className="h-4 w-4 text-accent" />
                  akshaya76barik@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-secondary-foreground/80">
                <MapPin className="h-4 w-4 text-accent mt-0.5" />
                Bhubaneswar, Odisha, India
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center text-sm text-secondary-foreground/60">
          <p>© {new Date().getFullYear()} Tulasi Generator Hub. All rights reserved.</p>
          <p className="mt-1">Generator Rental Services in Bhubaneswar, Cuttack, Puri, and All Over Odisha</p>
        </div>
      </div>
    </footer>
  )
}
