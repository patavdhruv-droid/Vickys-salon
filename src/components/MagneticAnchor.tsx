import { useRef, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../hooks/useScrollEffects';

interface MagneticAnchorProps {
  href: string;
  className?: string;
  ariaLabel?: string;
  strength?: number;
  children: ReactNode;
}

export function MagneticAnchor({
  href,
  className = '',
  ariaLabel,
  strength = 0.16,
  children,
}: MagneticAnchorProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const onPointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = Math.max(-6, Math.min(6, (e.clientX - (rect.left + rect.width / 2)) * strength));
    const dy = Math.max(-5, Math.min(5, (e.clientY - (rect.top + rect.height / 2)) * strength));
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const onPointerLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <a
      ref={ref}
      href={href}
      aria-label={ariaLabel}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), background-color 150ms ease' }}
      className={className}
    >
      {children}
    </a>
  );
}
