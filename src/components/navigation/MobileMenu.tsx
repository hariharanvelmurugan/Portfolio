import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { navLinks, personal } from '../../data/personal';
import { Logo } from '../common/Logo';
import { LinkedInIcon } from '../common/BrandIcons';
import { ThemeToggle } from '../common/ThemeToggle';
import { ResumeButton } from '../common/ResumeButton';
import { EASE_OUT_EXPO } from '../../utils/motion';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({ open, onClose, onNavigate, triggerRef }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const previousFocus = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      panelRef.current?.focus();
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        triggerRef.current?.focus();
      }
      if (event.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
      if (previousFocus) previousFocus.focus();
    };
  }, [open, onClose, triggerRef]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          ref={panelRef}
          tabIndex={-1}
          className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl outline-none lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="grid-pattern mask-radial absolute inset-0 opacity-50" aria-hidden="true" />
          <div className="relative flex h-full flex-col px-6 pb-8 pt-28 sm:px-10">
            <nav aria-label="Mobile primary" className="flex flex-col gap-1">
              {navLinks.map((link, index) => (
                <div key={link.id} className="overflow-hidden">
                  <motion.button
                    type="button"
                    onClick={() => {
                      onNavigate(link.id);
                      onClose();
                    }}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.06 + index * 0.05, duration: 0.5, ease: EASE_OUT_EXPO }}
                    className="group flex w-full items-center justify-between border-b border-line/60 py-4 text-left font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-subtle">0{index + 1}</span>
                      {link.label}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent2"
                      aria-hidden="true"
                    />
                  </motion.button>
                </div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.45 }}
              className="mt-auto space-y-6"
            >
              <div className="flex items-center gap-3">
                <ResumeButton size="md" />
                <ThemeToggle />
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                  aria-label="LinkedIn profile"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                  aria-label="Send an email"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <div className="flex items-center gap-3 text-xs text-subtle">
                <Logo size={22} />
                <span className="font-mono">{personal.email}</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
