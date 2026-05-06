import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, Compass } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { label: 'Hero', href: '#hero' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Features', href: '#features' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setOpen(false);
  };

  return (
    <motion.header
      className="fixed top-4 left-4 right-4 z-50 mx-auto max-w-6xl"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] as const }}
    >
      <motion.nav
        className={`flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3 shadow-lg backdrop-blur-md md:px-6 transition-colors duration-300 ${
          scrolled
            ? 'bg-white/90 dark:bg-slate-900/90'
            : 'bg-white/80 dark:bg-slate-900/80'
        }`}
        aria-label="Primary"
        animate={
          scrolled && !shouldReduceMotion
            ? {
                boxShadow: '0 10px 40px -10px rgba(0,0,0,0.15)',
              }
            : { boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }
        }
        transition={{ duration: 0.3 }}
      >
        <motion.a
          href="#hero"
          className="flex items-center gap-2 text-lg font-semibold text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
          whileHover={{ scale: shouldReduceMotion ? 1 : 1.02 }}
          whileTap={{ scale: shouldReduceMotion ? 1 : 0.98 }}
        >
          <Compass className="h-6 w-6 text-primary" aria-hidden="true" />
          <span className="font-outfit">Wanderlust</span>
        </motion.a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.4,
                delay: shouldReduceMotion ? 0 : 0.1 + i * 0.05,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
              whileHover={{
                backgroundColor: 'rgba(0,0,0,0.05)',
                color: 'var(--color-text)',
              }}
              className="rounded-lg px-3 py-2 text-sm font-medium text-text-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:hover:bg-white/10"
            >
              {link.label}
            </motion.a>
          ))}
          <div className="ml-2">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <motion.button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
            className="rounded-lg p-2 text-text hover:bg-black/5 dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            whileTap={{ scale: shouldReduceMotion ? 1 : 0.9 }}
          >
            <AnimatePresence mode="wait">
              {open ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-5 w-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] as const }}
            className="mt-2 overflow-hidden rounded-2xl border border-white/10 bg-white/90 shadow-lg backdrop-blur-md dark:border-white/5 dark:bg-slate-900/90 md:hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.3,
                    delay: shouldReduceMotion ? 0 : i * 0.05,
                  }}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-text-muted transition-colors hover:bg-black/5 hover:text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:hover:bg-white/10"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
