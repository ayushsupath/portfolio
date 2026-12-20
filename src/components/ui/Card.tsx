import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  as?: 'div' | 'article' | 'li';
  /** Adds a lime hover border. Use only for clickable cards. */
  interactive?: boolean;
  className?: string;
}

export default function Card({ children, as: Component = 'div', interactive = false, className = '' }: CardProps) {
  const hover = interactive ? 'transition-colors hover:border-lime-neon/40' : '';
  return (
    <Component className={`rounded-2xl border border-white/10 bg-white/5 p-5 md:p-8 ${hover} ${className}`}>
      {children}
    </Component>
  );
}
