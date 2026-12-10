import { Award, CalendarDays, GraduationCap, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { education } from '../data/education';
import { SectionHeading } from '../components/common/SectionHeading';
import { Reveal } from '../components/animations/Reveal';
import { SpotlightCard } from '../components/common/SpotlightCard';
import { EASE_SOFT } from '../utils/motion';
import type { LucideIcon } from 'lucide-react';

function StatTile({
  icon: Icon,
  label,
  value,
  suffix,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  suffix?: string;
}) {
  return (
    <SpotlightCard className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-surface/50 p-6 transition-colors duration-500 hover:border-accent/40">
      <div className="flex items-center justify-between">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/10 text-accent2 transition-colors duration-300 group-hover:text-accent">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">{label}</span>
      </div>
      <p className="mt-6 font-display text-4xl font-semibold tracking-tight text-foreground">
        {value}
        {suffix && <span className="ml-1.5 font-mono text-sm font-normal text-subtle">{suffix}</span>}
      </p>
    </SpotlightCard>
  );
}

export function Education() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="education" aria-labelledby="education-heading" className="relative py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <div className="container-hv">
        <SectionHeading id="education-heading" label="07 / EDUCATION" title="Academic Foundation." />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          {/* Degree card with animated timeline */}
          <Reveal>
            <SpotlightCard className="flex h-full flex-col rounded-2xl border border-line bg-surface/50 p-6 transition-colors duration-500 hover:border-accent/40 sm:p-8">
              <div className="flex flex-wrap items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent/25 via-accent2/15 to-accent3/25 text-accent ring-1 ring-inset ring-accent/20">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-subtle">Degree</p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    {education.degree}
                  </h3>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-accent2" aria-hidden="true" />
                    {education.institution}
                  </p>
                </div>
              </div>

              {/* Animated academic timeline */}
              <div className="mt-auto pt-10">
                <div className="relative">
                  <div aria-hidden="true" className="absolute left-[7px] right-[7px] top-[7px] h-px bg-line" />
                  <motion.div
                    aria-hidden="true"
                    className="absolute left-[7px] right-[7px] top-[7px] h-px origin-left bg-gradient-to-r from-accent via-accent2 to-accent3"
                    initial={reduceMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 1.2, delay: 0.2, ease: EASE_SOFT }}
                  />

                  <div className="relative flex items-start justify-between gap-6">
                    <div className="flex flex-col">
                      <span
                        aria-hidden="true"
                        className="h-[15px] w-[15px] rounded-full border-2 border-line bg-background"
                      />
                      <span className="mt-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                        Engineering Foundations
                      </span>
                      <span className="mt-1 text-[13px] text-foreground/90">Computer Science</span>
                    </div>
                    <div className="flex flex-col items-end text-right">
                      <motion.span
                        aria-hidden="true"
                        className="h-[15px] w-[15px] rounded-full border-2 border-accent bg-accent/20 ring-4 ring-accent/15"
                        initial={reduceMotion ? false : { scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.5, delay: 1.15, ease: EASE_SOFT }}
                      />
                      <span className="mt-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent2">
                        Graduated
                      </span>
                      <span className="mt-1 font-display text-sm font-semibold text-foreground">
                        {education.graduationYear}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* GPA + year tiles */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <Reveal delay={0.08} className="h-full">
              <StatTile icon={Award} label="Cumulative GPA" value={education.gpa} suffix="/ 10" />
            </Reveal>
            <Reveal delay={0.16} className="h-full">
              <StatTile icon={CalendarDays} label="Graduation Year" value={education.graduationYear} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
