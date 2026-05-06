import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Plane, Compass, Mountain } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { ref, isInView } = useScrollAnimation(0.5);

  const handleExplore = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const el = document.querySelector("#destinations");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.25 : 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const floatAnimation = (delay: number) => ({
    y: shouldReduceMotion ? 0 : [-8, 8, -8],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut" as const,
      delay,
    },
  });

  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-4 pt-32 md:px-8"
    >
      {/* Background gradient mesh */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute -left-1/4 -top-1/4 h-[60vw] w-[60vw] rounded-full bg-primary/10 blur-3xl dark:bg-primary/5"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          className="absolute -bottom-1/4 -right-1/4 h-[60vw] w-[60vw] rounded-full bg-secondary/10 blur-3xl dark:bg-secondary/5"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
          className="absolute left-1/2 top-1/2 h-[40vw] w-[40vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cta/5 blur-3xl"
        />
      </div>

      {/* Floating decorative icons */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={floatAnimation(0)}
          className="absolute left-[10%] top-[20%]"
        >
          <MapPin
            className="h-8 w-8 text-primary/20 dark:text-primary/10 md:h-12 md:w-12"
            aria-hidden="true"
          />
        </motion.div>
        <motion.div
          animate={floatAnimation(1)}
          className="absolute right-[15%] top-[25%]"
        >
          <Plane
            className="h-8 w-8 rotate-12 text-secondary/20 dark:text-secondary/10 md:h-12 md:w-12"
            aria-hidden="true"
          />
        </motion.div>
        <motion.div
          animate={floatAnimation(2)}
          className="absolute bottom-[20%] left-[20%]"
        >
          <Compass
            className="h-10 w-10 text-cta/20 dark:text-cta/10 md:h-14 md:w-14"
            aria-hidden="true"
          />
        </motion.div>
        <motion.div
          animate={floatAnimation(1.5)}
          className="absolute bottom-[25%] right-[10%]"
        >
          <Mountain
            className="h-10 w-10 text-primary/20 dark:text-primary/10 md:h-14 md:w-14"
            aria-hidden="true"
          />
        </motion.div>
      </div>

      <motion.div
        ref={ref}
        className="relative z-10 mx-auto max-w-4xl text-center"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.span
          variants={itemVariants}
          className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary dark:bg-primary/20"
        >
          Explore the Extraordinary
        </motion.span>

        <motion.h1
          variants={itemVariants}
          className="font-outfit text-4xl font-bold leading-tight tracking-tight text-text md:text-6xl lg:text-7xl"
        >
          Discover Your Next <span className="text-primary">Adventure</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mx-auto mt-6 max-w-2xl text-lg text-text-muted md:text-xl"
        >
          Curated journeys to the world's most breathtaking destinations. Let us
          craft unforgettable memories for the modern explorer.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.button
            type="button"
            onClick={handleExplore}
            whileHover={{ scale: shouldReduceMotion ? 1 : 1.05 }}
            whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
            className="rounded-xl bg-cta px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-cta/30 transition-shadow hover:shadow-cta/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Explore Destinations
          </motion.button>
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ scale: shouldReduceMotion ? 1 : 1.05 }}
            whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
            className="rounded-xl border border-text/10 bg-surface px-8 py-3.5 text-base font-semibold text-text transition-colors hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
