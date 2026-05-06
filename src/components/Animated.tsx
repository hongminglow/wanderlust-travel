import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface AnimatedProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade' | 'scale';
  amount?: number;
}

const directionOffsets = {
  up: { y: 40, x: 0 },
  down: { y: -40, x: 0 },
  left: { y: 0, x: -50 },
  right: { y: 0, x: 50 },
  fade: { y: 0, x: 0 },
  scale: { y: 0, x: 0 },
};

export default function Animated({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  amount = 0.25,
}: AnimatedProps) {
  const shouldReduceMotion = useReducedMotion();
  const { ref, isInView } = useScrollAnimation(amount);
  const offset = shouldReduceMotion ? { y: 0, x: 0 } : directionOffsets[direction];
  const initialScale = shouldReduceMotion || direction !== 'scale' ? 1 : 0.92;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        ...offset,
        scale: initialScale,
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              y: 0,
              x: 0,
              scale: 1,
              transition: {
                duration: shouldReduceMotion ? 0.25 : 0.6,
                ease: [0.22, 1, 0.36, 1] as const,
                delay: shouldReduceMotion ? 0 : delay / 1000,
              },
            }
          : {
              opacity: 0,
              ...offset,
              scale: initialScale,
              transition: {
                duration: shouldReduceMotion ? 0.2 : 0.4,
                ease: [0.22, 1, 0.36, 1] as const,
              },
            }
      }
    >
      {children}
    </motion.div>
  );
}
