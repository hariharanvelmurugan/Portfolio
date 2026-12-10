import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { navLinks, personal } from '../data/personal';
import { Logo } from '../components/common/Logo';
import { LinkedInIcon } from '../components/common/BrandIcons';
import { scrollToSection, scrollToTop } from '../utils/scroll';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  const handleNavigate = useCallback(
    (id: string) => {
      if (location.pathname === '/') {
        scrollToSection(id);
      } else {
        navigate('/', { state: { scrollTo: id } });
      }
    },
    [location.pathname, navigate],
  );

  const handleBrandClick = (event: React.MouseEvent) => {
    event.preventDefault();
    if (location.pathname === '/') {
      scrollToTop();
    } else {
      navigate('/');
    }
  };

  return (
    <footer className="relative border-t border-line bg-surface/40">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
      />
      <div className="container-hv py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a
              href="/"
              onClick={handleBrandClick}
              aria-label="Hariharan V — back to top"
              className="group inline-flex items-center gap-3 rounded-lg"
            >
              <Logo size={38} className="transition-transform duration-500 group-hover:rotate-[-6deg]" />
              <span className="flex flex-col leading-tight">
                <span className="font-display text-base font-semibold tracking-tight text-foreground">
                  {personal.name}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-subtle">
                  {personal.role}
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Built with React, TypeScript and a passion for creating meaningful digital experiences.
            </p>
          </div>

          {/* Quick navigation */}
          <nav aria-label="Footer">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-subtle">Navigate</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 md:grid-cols-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`/#${link.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      handleNavigate(link.id);
                    }}
                    className="group inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-accent2 transition-all duration-300 group-hover:w-3"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-subtle">Connect</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-foreground"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 text-subtle" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-2 break-all text-sm text-muted transition-colors duration-200 hover:text-foreground"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {personal.email}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {personal.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-subtle">
            © {year} {personal.name}. All rights reserved.
          </p>
          <p className="text-[12px] text-subtle">
            Designed &amp; Developed by <span className="text-foreground/80">{personal.name}</span>.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-surface text-muted transition-colors duration-300 hover:border-accent/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <ArrowUp
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
