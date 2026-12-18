import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import CinematicNavbar from './CinematicNavbar';
import EditorialFooter from './EditorialFooter';
import SimpleFooter from './SimpleFooter';

export default function Layout() {
  const location = useLocation();

  // Scroll to top on page change
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }, [location.pathname]);

  const showFooter = ['/', '/contact', '/projects'].includes(location.pathname);

  return (
    <div className="min-h-screen bg-dark-bg text-white overflow-x-hidden flex flex-col font-sans selection:bg-lime-neon selection:text-black">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded focus:bg-lime-neon focus:text-black focus:font-bold focus:uppercase focus:tracking-widest focus:text-xs focus:outline-none"
      >
        Skip to content
      </a>

      <CinematicNavbar />

      {/* Page Content */}
      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 w-full focus:outline-none">
        <Outlet />
      </main>

      {showFooter ? <EditorialFooter /> : <SimpleFooter />}
    </div>
  );
}
