import { useState } from 'react';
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

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setOpen(false);
  };

  return (
    <header className="fixed top-4 left-4 right-4 z-50 mx-auto max-w-6xl">
      <nav
        className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/80 px-4 py-3 shadow-lg backdrop-blur-md dark:border-white/5 dark:bg-slate-900/80 md:px-6"
        aria-label="Primary"
      >
        <a href="#hero" className="flex items-center gap-2 text-lg font-semibold text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg">
          <Compass className="h-6 w-6 text-primary" aria-hidden="true" />
          <span className="font-outfit">Wanderlust</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-text-muted transition-colors hover:bg-black/5 hover:text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:hover:bg-white/10"
            >
              {link.label}
            </a>
          ))}
          <div className="ml-2">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
            className="rounded-lg p-2 text-text hover:bg-black/5 dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="mt-2 rounded-2xl border border-white/10 bg-white/90 p-4 shadow-lg backdrop-blur-md dark:border-white/5 dark:bg-slate-900/90 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-text-muted transition-colors hover:bg-black/5 hover:text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
