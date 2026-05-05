import { Palmtree, Church, Landmark, TentTree, Waves, Building2 } from 'lucide-react';
import Animated from '../components/Animated';

const destinations = [
  {
    name: 'Bali',
    country: 'Indonesia',
    description: 'Tropical paradise with lush rice terraces, sacred temples, and vibrant coral reefs.',
    icon: Palmtree,
    gradient: 'from-emerald-400/20 to-teal-500/20',
    iconColor: 'text-emerald-500',
  },
  {
    name: 'Santorini',
    country: 'Greece',
    description: 'Iconic white-washed villages perched above the deep blue Aegean Sea.',
    icon: Church,
    gradient: 'from-sky-400/20 to-blue-500/20',
    iconColor: 'text-sky-500',
  },
  {
    name: 'Tokyo',
    country: 'Japan',
    description: 'A dazzling blend of ancient tradition and cutting-edge modernity.',
    icon: Landmark,
    gradient: 'from-rose-400/20 to-pink-500/20',
    iconColor: 'text-rose-500',
  },
  {
    name: 'Paris',
    country: 'France',
    description: 'The City of Light, famous for art, fashion, gastronomy, and romance.',
    icon: TentTree,
    gradient: 'from-violet-400/20 to-purple-500/20',
    iconColor: 'text-violet-500',
  },
  {
    name: 'Maldives',
    country: 'Indian Ocean',
    description: 'Crystal-clear lagoons, overwater villas, and untouched marine life.',
    icon: Waves,
    gradient: 'from-cyan-400/20 to-blue-500/20',
    iconColor: 'text-cyan-500',
  },
  {
    name: 'New York',
    country: 'USA',
    description: 'The city that never sleeps, packed with iconic landmarks and energy.',
    icon: Building2,
    gradient: 'from-amber-400/20 to-orange-500/20',
    iconColor: 'text-amber-500',
  },
];

export default function Destinations() {
  return (
    <section id="destinations" className="py-20 px-4 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Animated className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary dark:bg-primary/20">
            Popular Destinations
          </span>
          <h2 className="font-outfit text-3xl font-bold tracking-tight text-text md:text-5xl">
            Where Will You Go Next?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-text-muted">
            Hand-picked locations that promise wonder, relaxation, and unforgettable stories.
          </p>
        </Animated>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest, i) => {
            const Icon = dest.icon;
            return (
              <Animated key={dest.name} delay={i * 100}>
                <div
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:border-white/5"
                >
                  <div
                    className={`absolute inset-0 -z-10 bg-gradient-to-br ${dest.gradient} opacity-0 transition-opacity group-hover:opacity-100`}
                  />
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-background dark:bg-white/5">
                    <Icon className={`h-6 w-6 ${dest.iconColor}`} aria-hidden="true" />
                  </div>
                  <h3 className="font-outfit text-xl font-semibold text-text">{dest.name}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{dest.country}</p>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">{dest.description}</p>
                </div>
              </Animated>
            );
          })}
        </div>
      </div>
    </section>
  );
}
