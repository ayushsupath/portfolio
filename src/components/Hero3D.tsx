import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const CUBE_FACES = [
  { className: 'cube-face-front', title: 'CODE', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800' },
  { className: 'cube-face-back', title: 'DESIGN', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800' },
  { className: 'cube-face-left', title: 'SYSTEMS', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800' },
  { className: 'cube-face-right', title: 'DATA', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800' },
  { className: 'cube-face-top', title: 'CLOUD', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800' },
  { className: 'cube-face-bottom', title: 'SECURE', image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800' },
];

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-neon';

const ctaBase =
  'inline-flex w-full md:w-auto items-center justify-center rounded-full px-8 py-4 text-sm font-bold uppercase tracking-widest transition-transform hover:scale-105';

export default function Hero3D() {
  const devRef = useRef<HTMLDivElement>(null);

  // Parallax on the background "DEV": rAF-throttled, writes a CSS variable on the
  // element (no React re-renders), and is disabled under prefers-reduced-motion.
  useEffect(() => {
    const el = devRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId: number | null = null;

    const update = () => {
      frameId = null;
      el.style.setProperty('--dev-shift', `${-window.scrollY * 0.5}px`);
    };

    const onScroll = () => {
      if (frameId === null) frameId = window.requestAnimationFrame(update);
    };

    const detach = () => {
      window.removeEventListener('scroll', onScroll);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    const sync = () => {
      detach();
      if (motionQuery.matches) {
        el.style.setProperty('--dev-shift', '0px');
      } else {
        window.addEventListener('scroll', onScroll, { passive: true });
        update();
      }
    };

    sync();
    motionQuery.addEventListener('change', sync);
    return () => {
      motionQuery.removeEventListener('change', sync);
      detach();
    };
  }, []);

  return (
    <section className="relative w-full min-h-[100svh] overflow-hidden flex items-center bg-dark-bg pt-24 pb-12 md:pt-28 md:pb-16">
      {/* Massive Background Text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <div
          ref={devRef}
          className="whitespace-nowrap opacity-[0.03] font-black text-[50vw] md:text-[40vw] leading-none translate-y-[var(--dev-shift,0px)]"
        >
          DEV
        </div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-12 items-center">
        {/* Text */}
        <div className="min-w-0">
          <p className="text-sm md:text-base text-zinc-400 font-medium uppercase tracking-widest mb-3">
            Hi, I&apos;m
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-none tracking-tighter uppercase text-white mb-4">
            Ayush Supath
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-bold text-lime-neon uppercase tracking-widest mb-6">
            Full Stack Developer
          </p>
          <p className="text-lg md:text-xl text-zinc-300 leading-relaxed max-w-xl mb-4">
            I build fast, responsive web apps with React, TypeScript and FastAPI.
          </p>
          <p className="text-sm md:text-base text-zinc-500 mb-8 md:mb-10">
            MCA @ SGSITS Indore · Open to internship &amp; entry-level roles
          </p>
          <div className="flex flex-col md:flex-row gap-4">
            <Link to="/projects" className={`${ctaBase} bg-lime-neon text-black ${focusRing}`}>
              View My Work
            </Link>
            <Link
              to="/contact"
              className={`${ctaBase} border border-white/20 text-white hover:border-lime-neon hover:text-lime-neon ${focusRing}`}
            >
              Get In Touch
            </Link>
          </div>
        </div>

        {/* 3D Cube (decorative, desktop only) */}
        <div aria-hidden="true" className="hidden md:flex min-w-0 items-center justify-center">
          <div className="cube-container md:scale-[0.55] lg:scale-[0.7]">
            <div className="cube">
              {CUBE_FACES.map((face) => (
                <div key={face.title} className={`cube-face ${face.className} group overflow-hidden border border-white/10 bg-black`}>
                  <img
                    src={face.image}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-700 scale-105 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700"></div>
                  <span className="relative z-10 text-2xl md:text-4xl font-bold tracking-widest text-white m-auto drop-shadow-2xl">
                    {face.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
