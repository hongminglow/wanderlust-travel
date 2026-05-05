import { MapPin, Plane, Compass, Mountain } from 'lucide-react';
import Animated from '../components/Animated';

export default function Hero() {
  const handleExplore = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const el = document.querySelector('#destinations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-4 pt-32 md:px-8"
    >
      {/* Background gradient mesh */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-1/4 -top-1/4 h-[60vw] w-[60vw] rounded-full bg-primary/10 blur-3xl dark:bg-primary/5" />
        <div className="absolute -bottom-1/4 -right-1/4 h-[60vw] w-[60vw] rounded-full bg-secondary/10 blur-3xl dark:bg-secondary/5" />
        <div className="absolute left-1/2 top-1/2 h-[40vw] w-[40vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cta/5 blur-3xl" />
      </div>

      {/* Floating decorative icons */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <MapPin className="absolute left-[10%] top-[20%] h-8 w-8 text-primary/20 dark:text-primary/10 md:h-12 md:w-12" aria-hidden="true" />
        <Plane className="absolute right-[15%] top-[25%] h-8 w-8 rotate-12 text-secondary/20 dark:text-secondary/10 md:h-12 md:w-12" aria-hidden="true" />
        <Compass className="absolute bottom-[20%] left-[20%] h-10 w-10 text-cta/20 dark:text-cta/10 md:h-14 md:w-14" aria-hidden="true" />
        <Mountain className="absolute bottom-[25%] right-[10%] h-10 w-10 text-primary/20 dark:text-primary/10 md:h-14 md:w-14" aria-hidden="true" />
      </div>

      <Animated className="relative z-10 mx-auto max-w-4xl text-center">
        <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary dark:bg-primary/20">
          Explore the Extraordinary
        </span>

        <h1 className="font-outfit text-4xl font-bold leading-tight tracking-tight text-text md:text-6xl lg:text-7xl">
          Discover Your Next{' '}
          <span className="text-primary">Adventure</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-text-muted md:text-xl">
          Curated journeys to the world's most breathtaking destinations. Let us craft
          unforgettable memories for the modern explorer.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={handleExplore}
            className="rounded-xl bg-cta px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-cta/30 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Explore Destinations
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="rounded-xl border border-text/10 bg-surface px-8 py-3.5 text-base font-semibold text-text transition-colors hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
          >
            Get in Touch
          </a>
        </div>
      </Animated>
    </section>
  );
}
