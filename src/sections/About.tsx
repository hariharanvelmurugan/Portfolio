import {
  Boxes,
  Gauge,
  Layers,
  MapPin,
  MonitorSmartphone,
  Plug,
  ShieldCheck,
  Building,
} from 'lucide-react';
import { personal } from '../data/personal';
import { expertise } from '../data/highlights';
import { SectionHeading } from '../components/common/SectionHeading';
import { Reveal } from '../components/animations/Reveal';
import { SpotlightCard } from '../components/common/SpotlightCard';
import type { Expertise } from '../types';

const expertiseIcons = {
  architecture: Layers,
  responsive: MonitorSmartphone,
  api: Plug,
  performance: Gauge,
  state: Boxes,
  rbac: ShieldCheck,
} as const;

function ExpertiseCard({ item, index }: { item: Expertise; index: number }) {
  const Icon = expertiseIcons[item.icon];

  return (
    <Reveal delay={0.05 + index * 0.06} className="h-full">
      <SpotlightCard className="group h-full rounded-xl border border-line bg-surface/50 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_50px_-30px_rgba(99,102,241,0.45)]">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent2 transition-transform duration-500 group-hover:scale-110 group-hover:text-accent">
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-display text-[15px] font-medium tracking-tight text-foreground">
          {item.title}
        </h3>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.description}</p>
      </SpotlightCard>
    </Reveal>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-24 sm:py-28 lg:py-32">
      <div className="container-hv">
        <SectionHeading id="about-heading" label={personal.about.label} title={personal.about.heading} />

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Narrative */}
          <div>
            <Reveal>
              <p className="font-display text-lg leading-relaxed text-foreground/90 sm:text-xl">
                {personal.about.paragraphs[0]}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                {personal.about.paragraphs[1]}
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                {personal.about.paragraphs[2]}
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                {personal.about.paragraphs[3]}
              </p>
            </Reveal>

            <Reveal delay={0.28}>
              <dl className="mt-9 grid gap-4 rounded-xl border border-line bg-surface/40 p-5 font-mono text-xs sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent2" aria-hidden="true" />
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-subtle">Based in</dt>
                    <dd className="mt-1 text-foreground/90">{personal.location}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Building className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent2" aria-hidden="true" />
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-subtle">Currently at</dt>
                    <dd className="mt-1 text-foreground/90">{personal.company}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent2" aria-hidden="true" />
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-subtle">Focus</dt>
                    <dd className="mt-1 text-foreground/90">Enterprise React applications</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent2" aria-hidden="true" />
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-subtle">Experience</dt>
                    <dd className="mt-1 text-foreground/90">2 years · AI &amp; cybersecurity project exposure</dd>
                  </div>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* Expertise bento */}
          <div className="grid gap-4 sm:grid-cols-2">
            {expertise.map((item, index) => (
              <ExpertiseCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
