import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Briefcase, Building2, Check, ChevronDown, GraduationCap, MapPin } from 'lucide-react';
import { experience } from '../data/experience';
import type { ExperienceItem } from '../types';
import { SectionHeading } from '../components/common/SectionHeading';
import { Reveal } from '../components/animations/Reveal';
import { TechBadge } from '../components/common/TechBadge';
import { cn } from '../utils/cn';

function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);
  const reduceMotion = useReducedMotion();
  const isRole = item.kind !== 'milestone';
  const panelId = `responsibilities-${item.id}`;

  return (
    <Reveal delay={index * 0.1} className="relative pl-9 sm:pl-12">
      {/* Timeline node */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-1 grid h-7 w-7 -translate-x-[13px] place-items-center rounded-full border border-line bg-elevated text-accent2 sm:-translate-x-[15px]"
      >
        {isRole ? <Briefcase className="h-3.5 w-3.5" /> : <GraduationCap className="h-3.5 w-3.5" />}
      </span>

      <div
        className={cn(
          'group rounded-xl border p-5 transition-colors duration-500 sm:p-7',
          isRole
            ? 'border-line bg-surface/50 hover:border-accent/40'
            : 'border-line/70 bg-surface/30',
        )}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              {item.role}
            </h3>
            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                {isRole ? (
                  <Building2 className="h-3.5 w-3.5 text-accent2" aria-hidden="true" />
                ) : (
                  <GraduationCap className="h-3.5 w-3.5 text-accent2" aria-hidden="true" />
                )}
                {item.company}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {item.location}
              </span>
            </p>
          </div>
          <span className="rounded-md border border-accent/25 bg-accent/10 px-2.5 py-1 font-mono text-[11px] text-accent2">
            {item.period}
          </span>
        </div>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{item.summary}</p>

        {item.technologies.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {item.technologies.map((tech) => (
              <TechBadge key={tech} name={tech} />
            ))}
          </div>
        )}

        {item.responsibilities.length > 0 && (
          <>
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              aria-controls={panelId}
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-line bg-elevated/70 px-3 py-1.5 text-xs font-medium text-muted transition-colors duration-300 hover:border-accent/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {expanded ? 'Hide responsibilities' : `Key responsibilities (${item.responsibilities.length})`}
              <ChevronDown
                className={cn('h-3.5 w-3.5 transition-transform duration-300', expanded && 'rotate-180')}
                aria-hidden="true"
              />
            </button>

            <motion.div
              id={panelId}
              initial={false}
              animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <ul className="mt-4 grid gap-2.5 border-t border-line/70 pt-4 sm:grid-cols-2 sm:gap-x-6">
                {item.responsibilities.map((responsibility) => (
                  <li key={responsibility} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted">
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accent/10">
                      <Check className="h-2.5 w-2.5 text-accent2" aria-hidden="true" />
                    </span>
                    {responsibility}
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </div>
    </Reveal>
  );
}

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.85', 'end 0.65'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="relative py-24 sm:py-28 lg:py-32">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-line to-transparent" aria-hidden="true" />
      <div className="container-hv">
        <SectionHeading label="02 / EXPERIENCE" title="My Professional Journey." />

        <div ref={timelineRef} className="relative mt-14">
          {/* Progress line */}
          <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-line">
            <motion.div
              className="h-full w-full origin-top bg-gradient-to-b from-accent via-accent2 to-accent3"
              style={{ scaleY: reduceMotion ? 1 : progress }}
            />
          </div>

          <div className="space-y-10">
            {experience.map((item, index) => (
              <ExperienceCard key={item.id} item={item} index={index} />
            ))}

            <Reveal delay={0.15} className="relative pl-9 sm:pl-12">
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 grid h-7 w-7 -translate-x-[13px] place-items-center rounded-full border border-dashed border-line bg-background text-subtle sm:-translate-x-[15px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent2" />
              </span>
              <p className="py-1 font-mono text-xs text-subtle">The journey continues…</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
