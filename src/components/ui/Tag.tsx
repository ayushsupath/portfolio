import type { ReactNode } from 'react';

interface TagProps {
  children: ReactNode;
  className?: string;
}

export default function Tag({ children, className = '' }: TagProps) {
  return (
    <span
      className={`inline-flex max-w-full items-center rounded-full border border-white/10 px-3 py-1 text-[11px] md:text-xs font-medium uppercase tracking-widest text-zinc-300 break-words ${className}`}
    >
      {children}
    </span>
  );
}
