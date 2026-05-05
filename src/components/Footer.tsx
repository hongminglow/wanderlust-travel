import { Compass, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface py-12 dark:border-white/5">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#hero" className="flex items-center gap-2 text-lg font-semibold text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg">
              <Compass className="h-6 w-6 text-primary" aria-hidden="true" />
              <span className="font-outfit">Wanderlust</span>
            </a>
            <p className="mt-3 text-sm text-text-muted">
              Curating unforgettable journeys for the modern explorer.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text">Explore</h3>
            <ul className="mt-3 space-y-2">
              {['Destinations', 'Features', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="rounded text-sm text-text-muted transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text">Legal</h3>
            <ul className="mt-3 space-y-2">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                <li key={item}>
                  <span className="cursor-default text-sm text-text-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text">Contact</h3>
            <ul className="mt-3 space-y-2">
              <li className="flex items-center gap-2 text-sm text-text-muted">
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                hello@wanderlust.travel
              </li>
              <li className="flex items-center gap-2 text-sm text-text-muted">
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-start gap-2 text-sm text-text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                123 Adventure Lane, San Francisco, CA
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 dark:border-white/5 sm:flex-row">
          <p className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} Wanderlust Travel. All rights reserved.
          </p>
          <p className="text-xs text-text-muted">Designed with curiosity.</p>
        </div>
      </div>
    </footer>
  );
}
