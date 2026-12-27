import type { ReactNode } from 'react';
import { useInView, usePrefersReducedMotion } from '../hooks/useScrollEffects';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const { ref, inView } = useInView(0.08);
  const reduced = usePrefersReducedMotion();

  const visible = reduced || inView;

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: reduced ? '0ms' : `${delayMs}ms`,
      }}
      className={`transition-[opacity,transform] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}
