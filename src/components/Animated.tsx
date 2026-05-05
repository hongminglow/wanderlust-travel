import { useInView } from '../hooks/useInView';
import type { ReactNode } from 'react';

interface AnimatedProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function Animated({ children, className = '', delay = 0 }: AnimatedProps) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`animate-fade-up ${inView ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
