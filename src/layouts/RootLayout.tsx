import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Navbar } from '../components/navigation/Navbar';
import { Footer } from '../sections/Footer';
import { ScrollProgress } from '../components/animations/ScrollProgress';
import { CursorGlow } from '../components/animations/CursorGlow';
import { PageLoader } from '../components/animations/PageLoader';
import { EASE_SOFT } from '../utils/motion';

export function RootLayout() {
  const location = useLocation();
  const prevPathname = useRef(location.pathname);

  // Reset scroll only when the route actually changes, and not when the
  // navigation targets a specific section (the destination page scrolls).
  useEffect(() => {
    const changed = prevPathname.current !== location.pathname;
    prevPathname.current = location.pathname;
    if (!changed) return;
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) return;
    window.scrollTo(0, 0);
  }, [location.pathname, location.state]);

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <CursorGlow />
      <PageLoader />
      <Navbar />
      <main id="main-content" className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_SOFT }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
