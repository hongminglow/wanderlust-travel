import { Star, Quote } from 'lucide-react';
import Animated from '../components/Animated';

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
  return (
    <section id="testimonials" className="py-20 px-4 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Animated className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary dark:bg-primary/20">
            Traveler Stories
          </span>
          <h2 className="font-outfit text-3xl font-bold tracking-tight text-text md:text-5xl">
            Loved by Explorers
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-text-muted">
            Hear from travelers who turned their dreams into memories with Wanderlust.
          </p>
        </Animated>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Animated key={t.author} delay={i * 100}>
              <div
                className="relative rounded-2xl border border-white/10 bg-surface p-6 shadow-sm dark:border-white/5"
              >
                <Quote className="absolute right-6 top-6 h-8 w-8 text-primary/10 dark:text-primary/5" aria-hidden="true" />

                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-cta text-cta"
                      aria-hidden="true"
                    />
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
              </div>
            </Animated>
          ))}
        </div>
      </div>
    </section>
  );
}
