import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { navLinks, type NavSectionId } from '../../data/personal';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Logo } from '../common/Logo';
import { ThemeToggle } from '../common/ThemeToggle';
import { ResumeButton } from '../common/ResumeButton';
import { MobileMenu } from './MobileMenu';
import { scrollToSection, scrollToTop } from '../../utils/scroll';
import { cn } from '../../utils/cn';

const sectionIds: NavSectionId[] = navLinks.map((link) => link.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const active = useActiveSection(sectionIds, location.pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = useCallback(
    (id: string) => {
      setMenuOpen(false);
      if (location.pathname === '/') {
        scrollToSection(id);
      } else {
        navigate('/', { state: { scrollTo: id } });
      }
    },
    [location.pathname, navigate],
  );

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const handleBrandClick = (event: React.MouseEvent) => {
    event.preventDefault();
    setMenuOpen(false);
    if (isHome) {
      scrollToTop();
    } else {
      navigate('/');
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-hv pt-3 sm:pt-4">
        <nav
          aria-label="Primary"
          className={cn(
            'flex items-center justify-between gap-2 rounded-2xl border px-3 py-2 transition-all duration-500 sm:gap-3 sm:px-4',
            scrolled || menuOpen
              ? 'glass border-line/80 shadow-[0_16px_48px_-24px_rgba(2,6,23,0.55)]'
              : 'border-transparent bg-transparent',
          )}
        >
          {/* Brand */}
          <a
            href="/"
            onClick={handleBrandClick}
            aria-label="Hariharan V — back to top"
            className="group flex shrink-0 items-center gap-2.5 rounded-lg"
          >
            <Logo size={34} className="transition-transform duration-500 group-hover:rotate-[-6deg]" />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-[15px] font-semibold tracking-tight text-foreground">
                Hariharan V
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-subtle">
                Frontend Developer
              </span>
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden flex-1 items-center justify-center lg:flex">
            {navLinks.map((link) => {
              const isActive = isHome && active === link.id;
              return (
                <a
                  key={link.id}
                  href={`/#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavigate(link.id);
                  }}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative px-3 py-2 text-[13px] font-medium transition-colors duration-300 xl:px-3.5',
                    isActive ? 'text-foreground' : 'text-muted hover:text-foreground',
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-2.5 -bottom-[2px] h-px bg-gradient-to-r from-accent to-accent2"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <ResumeButton size="sm" className="hidden sm:inline-flex" />
            <ThemeToggle />
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="relative grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-foreground transition-colors hover:border-accent/50 lg:hidden"
            >
              <span className="relative block h-[13px] w-[18px]" aria-hidden="true">
                <motion.span
                  animate={menuOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute left-0 top-0 block h-[1.5px] w-[18px] rounded-full bg-current"
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 top-[5.5px] block h-[1.5px] w-[18px] rounded-full bg-current"
                />
                <motion.span
                  animate={menuOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute left-0 top-[11px] block h-[1.5px] w-[18px] rounded-full bg-current"
                />
              </span>
            </button>
          </div>
        </nav>
      </div>

      <MobileMenu open={menuOpen} onClose={closeMenu} onNavigate={handleNavigate} triggerRef={triggerRef} />
    </header>
  );
}
