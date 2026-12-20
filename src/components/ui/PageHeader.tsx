interface PageHeaderProps {
  /** White leading part of the heading, e.g. "About". Omit for accent-only headings. */
  title?: string;
  /** Word rendered in lime-neon, e.g. "Me". */
  accent: string;
  subtitle?: string;
}

export default function PageHeader({ title, accent, subtitle }: PageHeaderProps) {
  return (
    <header className="mb-10 md:mb-16">
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-none tracking-tighter uppercase text-white break-words">
        {title && <>{title} </>}
        <span className="text-lime-neon">{accent}</span>
      </h1>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base md:text-lg text-zinc-400 leading-relaxed">{subtitle}</p>
      )}
    </header>
  );
}
