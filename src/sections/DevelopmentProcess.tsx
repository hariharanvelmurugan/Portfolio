import { useLayoutEffect, useRef } from 'react';
import { Code2, Compass, Gauge, PenTool, Plug, Rocket } from 'lucide-react';
import { processSteps } from '../data/process';
import { SectionHeading } from '../components/common/SectionHeading';
import { Reveal } from '../components/animations/Reveal';
import type { ProcessStep } from '../types';

const stepIcons = {
  understand: Compass,
  design: PenTool,
  develop: Code2,
  integrate: Plug,
  optimize: Gauge,
  deliver: Rocket,
} as const;

function StepIcon({ step }: { step: ProcessStep }) {
  const Icon = stepIcons[step.icon];
  return <Icon className="h-5 w-5" aria-hidden="true" />;
}

/** GSAP-driven animated workflow: horizontal on desktop, vertical on mobile. */
export function DevelopmentProcess() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let mm: gsap.MatchMedia | null = null;
    let cancelled = false;

    // GSAP is loaded on demand so it never blocks the initial bundle.
    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const desktop = section.querySelector<HTMLElement>('.js-process-desktop');
        const mobile = section.querySelector<HTMLElement>('.js-process-mobile');

        if (desktop) {
          const line = desktop.querySelector<HTMLElement>('.js-process-line');
          if (line) {
            gsap.fromTo(
              line,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: { trigger: desktop, start: 'top 78%', end: 'bottom 72%', scrub: 0.6 },
              },
            );
          }
          gsap.from(desktop.querySelectorAll('.js-process-node'), {
            scale: 0.7,
            opacity: 0,
            duration: 0.5,
            stagger: 0.09,
            ease: 'back.out(1.5)',
            scrollTrigger: { trigger: desktop, start: 'top 80%', once: true },
          });
        }

        if (mobile) {
          const line = mobile.querySelector<HTMLElement>('.js-process-line');
          if (line) {
            gsap.fromTo(
              line,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: { trigger: mobile, start: 'top 80%', end: 'bottom 72%', scrub: 0.6 },
              },
            );
          }
          gsap.from(mobile.querySelectorAll('.js-process-node'), {
            scale: 0.7,
            opacity: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: 'back.out(1.5)',
            scrollTrigger: { trigger: mobile, start: 'top 82%', once: true },
          });
        }
      });
    })();

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return (
    <section id="process" ref={sectionRef} className="relative py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <div className="container-hv">
        <SectionHeading
          label="05 / HOW I WORK"
          title="From Requirements to Reliable Digital Products."
          description="A practical workflow refined through enterprise delivery — each step feeds the next, from first requirement to a supported release."
        />

        {/* Desktop: horizontal workflow */}
        <div className="js-process-desktop relative mt-16 hidden lg:block">
          <div aria-hidden="true" className="absolute inset-x-8 top-7 h-px bg-line" />
          <div
            aria-hidden="true"
            className="js-process-line absolute inset-x-8 top-7 h-px origin-left bg-gradient-to-r from-accent via-accent2 to-accent3"
          />
          <div className="grid grid-cols-6 gap-3">
            {processSteps.map((step) => (
              <div key={step.number} className="group relative flex flex-col items-center px-1 text-center">
                <div className="js-process-node relative z-10 grid h-14 w-14 place-items-center rounded-2xl border border-line bg-elevated text-accent2 shadow-[0_10px_30px_-18px_rgba(99,102,241,0.6)] transition-colors duration-500 group-hover:border-accent/50 group-hover:text-accent">
                  <StepIcon step={step} />
                </div>
                <span className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">
                  Step {step.number}
                </span>
                <h3 className="mt-1.5 font-display text-[15px] font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical workflow */}
        <div className="js-process-mobile relative mt-12 lg:hidden">
          <div aria-hidden="true" className="absolute bottom-8 left-[27px] top-8 w-px bg-line" />
          <div
            aria-hidden="true"
            className="js-process-line absolute bottom-8 left-[27px] top-8 w-px origin-top bg-gradient-to-b from-accent via-accent2 to-accent3"
          />
          <ol className="space-y-7">
            {processSteps.map((step) => (
              <li key={step.number} className="relative flex gap-5">
                <div className="js-process-node relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-line bg-elevated text-accent2 shadow-[0_10px_30px_-18px_rgba(99,102,241,0.6)]">
                  <StepIcon step={step} />
                </div>
                <div className="pt-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">
                    Step {step.number}
                  </span>
                  <h3 className="mt-1 font-display text-[15px] font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">
            <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent to-accent2" />
            Iterative delivery · review at every stage
          </p>
        </Reveal>
      </div>
    </section>
  );
}
