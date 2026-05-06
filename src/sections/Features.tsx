import { motion, useReducedMotion } from 'framer-motion';
import { Route, Globe, Headphones, BadgeCheck } from 'lucide-react';
import Animated from '../components/Animated';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const features = [
  {
    title: 'Curated Itineraries',
    description: 'Handcrafted travel plans designed by experts who have walked every path before you.',
    icon: Route,
  },
  {
    title: 'Local Experiences',
    description: 'Connect with authentic culture through guided tours, cooking classes, and hidden gems.',
    icon: Globe,
  },
  {
    title: '24/7 Support',
    description: 'Our travel concierges are always a message away, no matter what time zone you are in.',
    icon: Headphones,
  },
  {
    title: 'Best Price Guarantee',
    description: 'We match prices and unlock exclusive deals so you get the most value from every trip.',
    icon: BadgeCheck,
  },
];

export default function Features() {
  const shouldReduceMotion = useReducedMotion();
  const { ref: headerRef, isInView: headerInView } = useScrollAnimation(0.5);

  const headerVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.25 : 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section id="features" className="py-20 px-4 md:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={headerRef}
          className="mb-12 text-center"
          variants={headerVariants}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
        >
          <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary dark:bg-primary/20">
            Why Wanderlust
          </span>
          <h2 className="font-outfit text-3xl font-bold tracking-tight text-text md:text-5xl">
            Travel Smarter
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-text-muted">
            We handle the details so you can focus on the moments that matter most.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Animated
                key={feature.title}
                className="h-full"
                delay={index * 80}
                direction="up"
                amount={0.35}
              >
                <motion.div
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -6,
                          transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const },
                        }
                  }
                  className="h-full rounded-2xl border border-white/10 bg-surface p-6 text-center shadow-sm transition-shadow hover:shadow-lg dark:border-white/5"
                >
                  <motion.div
                    className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 dark:bg-primary/20"
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { scale: 1.1, rotate: 5, transition: { duration: 0.3 } }
                    }
                  >
                    <Icon className="h-7 w-7 text-primary" aria-hidden="true" />
                  </motion.div>
                  <h3 className="font-outfit text-lg font-semibold text-text">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{feature.description}</p>
                </motion.div>
              </Animated>
            );
          })}
        </div>
      </div>
    </section>
  );
}
