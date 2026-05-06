import { useInView } from 'framer-motion';
import { useRef } from 'react';

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(amount: number = 0.35) {
  const ref = useRef<T>(null);
  const isInView = useInView(ref, {
    once: false,
    amount,
    margin: '0px 0px -10% 0px',
  });

  return { ref, isInView };
}
