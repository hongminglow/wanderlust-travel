import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const { ref: containerRef, isInView: containerInView } = useScrollAnimation(0.25);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.25 : 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: shouldReduceMotion ? 0.25 : 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section id="contact" className="py-20 px-4 md:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={containerRef}
          className="rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 p-8 dark:from-primary/5 dark:to-secondary/5 md:p-16"
          variants={containerVariants}
          initial="hidden"
          animate={containerInView ? 'visible' : 'hidden'}
        >
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div variants={itemVariants}>
              <h2 className="font-outfit text-3xl font-bold tracking-tight text-text md:text-5xl">
                Ready to Begin Your Journey?
              </h2>
              <p className="mt-4 text-lg text-text-muted">
                Whether you dream of tropical beaches or mountain peaks, our travel experts are here to craft your perfect itinerary.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <motion.a
                  href="mailto:hello@wanderlust.travel"
                  whileHover={{ scale: shouldReduceMotion ? 1 : 1.05 }}
                  whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-cta px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-cta/30 transition-shadow hover:shadow-cta/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Start Your Journey
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="rounded-2xl border border-white/10 bg-surface p-6 shadow-sm dark:border-white/5"
            >
              <h3 className="font-outfit text-lg font-semibold text-text">Contact Us</h3>
              <p className="mt-1 text-sm text-text-muted">We typically respond within 24 hours.</p>

              <ul className="mt-6 space-y-4">
                <motion.li
                  className="flex items-start gap-3"
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-text">Email</p>
                    <a href="mailto:hello@wanderlust.travel" className="text-sm text-text-muted transition-colors hover:text-primary">
                      hello@wanderlust.travel
                    </a>
                  </div>
                </motion.li>
                <motion.li
                  className="flex items-start gap-3"
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-text">Phone</p>
                    <a href="tel:+15551234567" className="text-sm text-text-muted transition-colors hover:text-primary">
                      +1 (555) 123-4567
                    </a>
                  </div>
                </motion.li>
                <motion.li
                  className="flex items-start gap-3"
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-text">Office</p>
                    <p className="text-sm text-text-muted">123 Adventure Lane, San Francisco, CA 94102</p>
                  </div>
                </motion.li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
