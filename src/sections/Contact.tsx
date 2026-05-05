import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import Animated from '../components/Animated';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Animated>
          <div className="rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 p-8 dark:from-primary/5 dark:to-secondary/5 md:p-16">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <Animated delay={100}>
                <div>
                  <h2 className="font-outfit text-3xl font-bold tracking-tight text-text md:text-5xl">
                    Ready to Begin Your Journey?
                  </h2>
                  <p className="mt-4 text-lg text-text-muted">
                    Whether you dream of tropical beaches or mountain peaks, our travel experts are here to craft your perfect itinerary.
                  </p>
                  <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                    <a
                      href="mailto:hello@wanderlust.travel"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-cta px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-cta/30 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      Start Your Journey
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Animated>

              <Animated delay={200}>
                <div className="rounded-2xl border border-white/10 bg-surface p-6 shadow-sm dark:border-white/5">
                  <h3 className="font-outfit text-lg font-semibold text-text">Contact Us</h3>
                  <p className="mt-1 text-sm text-text-muted">We typically respond within 24 hours.</p>

                  <ul className="mt-6 space-y-4">
                    <li className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-text">Email</p>
                        <a href="mailto:hello@wanderlust.travel" className="text-sm text-text-muted transition-colors hover:text-primary">
                          hello@wanderlust.travel
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-text">Phone</p>
                        <a href="tel:+15551234567" className="text-sm text-text-muted transition-colors hover:text-primary">
                          +1 (555) 123-4567
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-text">Office</p>
                        <p className="text-sm text-text-muted">123 Adventure Lane, San Francisco, CA 94102</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </Animated>
            </div>
          </div>
        </Animated>
      </div>
    </section>
  );
}
