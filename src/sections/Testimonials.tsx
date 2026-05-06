import { motion, useReducedMotion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';
import Animated from '../components/Animated';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonials = [
  {
    quote: 'Wanderlust planned our honeymoon to the Maldives flawlessly. Every detail was perfect, from the overwater villa to the sunset dinner.',
    author: 'Sarah & James',
    role: 'Honeymooners',
    rating: 5,
  },
  {
    quote: 'As a solo traveler, safety and convenience matter most. Their local guides in Tokyo made me feel at home in a foreign city.',
    author: 'Elena Rodriguez',
    role: 'Solo Traveler',
    rating: 5,
  },
  {
    quote: 'We booked a family trip to Bali and the kids are still talking about it months later. Truly magical experiences for all ages.',
    author: 'The Chen Family',
    role: 'Family Vacation',
    rating: 5,
  },
];

export default function Testimonials() {
  const shouldReduceMotion = useReducedMotion();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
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
    <section id="testimonials" className="py-20 px-4 md:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={headerRef}
          className="mb-12 text-center"
          variants={headerVariants}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
        >
          <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary dark:bg-primary/20">
            Traveler Stories
          </span>
          <h2 className="font-outfit text-3xl font-bold tracking-tight text-text md:text-5xl">
            Loved by Explorers
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-text-muted">
            Hear from travelers who turned their dreams into memories with Wanderlust.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Animated
              key={t.author}
              className="h-full"
              delay={i * 90}
              direction="up"
              amount={0.35}
            >
              <motion.div
                onHoverStart={() => setHoveredIndex(i)}
                onHoverEnd={() => setHoveredIndex(null)}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -6, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const } }
                }
                className="relative h-full rounded-2xl border border-white/10 bg-surface p-6 shadow-sm transition-shadow hover:shadow-lg dark:border-white/5"
              >
                <Quote className="absolute right-6 top-6 h-8 w-8 text-primary/10 dark:text-primary/5" aria-hidden="true" />

                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <motion.div
                      key={idx}
                      initial={false}
                      animate={
                        hoveredIndex === i && !shouldReduceMotion
                          ? { scale: [1, 1.3, 1], rotate: [0, 15, 0] }
                          : {}
                      }
                      transition={{ delay: idx * 0.05, duration: 0.3 }}
                    >
                      <Star
                        className="h-4 w-4 fill-cta text-cta"
                        aria-hidden="true"
                      />
                    </motion.div>
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-text-muted">{t.quote}</p>

                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-outfit text-sm font-semibold text-primary dark:bg-primary/20">
                    {t.author.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text">{t.author}</p>
                    <p className="text-xs text-text-muted">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </Animated>
          ))}
        </div>
      </div>
    </section>
  );
}
