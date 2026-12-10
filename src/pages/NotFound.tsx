import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Logo } from '../components/common/Logo';

export function NotFound() {
  const navigate = useNavigate();

  usePageMeta({
    title: 'Page Not Found | Hariharan V',
    description: 'The page you are looking for could not be found. Return to the portfolio homepage.',
    path: '/404',
  });

  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 py-32 text-center">
      <div aria-hidden="true" className="grid-pattern mask-radial absolute inset-0 -z-10 opacity-40" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/3 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <Logo size={56} animated />
      <p className="mt-8 font-mono text-xs uppercase tracking-[0.4em] text-accent2">404</p>
      <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.2rem,6vw,3.8rem)] font-semibold leading-[1.05] tracking-tight text-foreground text-balance">
        This page took a wrong <span className="text-gradient">turn</span>.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The page you are looking for doesn&apos;t exist or may have moved. Let&apos;s get you back to
        something useful.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex h-11 items-center gap-2 rounded-lg border border-transparent bg-accent px-5 text-sm font-medium text-white shadow-[0_10px_36px_-14px_var(--accent)] transition-colors duration-300 hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-surface/70 px-5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Go Back
        </button>
      </div>
    </section>
  );
}
