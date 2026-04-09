import Link from 'next/link'
import { Instagram, MapPin, Clock } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="font-heading text-xl font-bold text-primary mb-3">
              Coffee Cool
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Helados artesanales elaborados con los mejores ingredientes.
              ¡Date un gusto con nuestros deliciosos sabores!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-foreground mb-3">
              Enlaces Rápidos
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/catalogo"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Catálogo
                </Link>
              </li>
              <li>
                <Link
                  href="/ubicacion"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Ubicación
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-foreground mb-3">
              Contacto
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Calle Principal #123
                  <br />
                  Ciudad, Estado
                </p>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Lun - Dom: 10:00 AM - 10:00 PM
                </p>
              </div>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram className="h-4 w-4" />
                <span>@coffeecool</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Coffee Cool. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
