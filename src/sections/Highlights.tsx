import { Briefcase, Building2, FolderKanban, ShieldCheck } from 'lucide-react';
import { highlights } from '../data/highlights';
import { CountUp } from '../components/animations/CountUp';
import { Reveal } from '../components/animations/Reveal';
import { SpotlightCard } from '../components/common/SpotlightCard';
import type { Highlight } from '../types';

const icons = {
  experience: Briefcase,
  projects: FolderKanban,
  enterprise: Building2,
  ai: ShieldCheck,
} as const;

function HighlightCard({ highlight, index }: { highlight: Highlight; index: number }) {
  const Icon = icons[highlight.icon];

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <SpotlightCard className="group relative h-full overflow-hidden rounded-xl border border-line bg-surface/50 p-5 transition-colors duration-500 hover:border-accent/40 sm:p-6">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px w-0 bg-gradient-to-r from-accent via-accent2 to-transparent transition-all duration-700 group-hover:w-full"
        />
        <div className="flex items-center justify-between">
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-elevated text-accent2 transition-colors duration-300 group-hover:border-accent/40 group-hover:text-accent">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-mono text-[10px] text-subtle">0{index + 1}</span>
        </div>

        {typeof highlight.value === 'number' ? (
          <p className="mt-5 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-[2.6rem]">
            <CountUp value={highlight.value} suffix={highlight.suffix} />
          </p>
        ) : (
          <div className="mt-5 h-[2.6rem] flex items-end">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/25 bg-accent/10 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent2">
              {highlight.icon === 'ai' ? 'AI × Security' : 'Enterprise'}
            </span>
          </div>
        )}

        <p className="mt-2 font-display text-[15px] font-medium leading-snug text-foreground">
          {highlight.label}
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">{highlight.description}</p>
      </SpotlightCard>
    </Reveal>
  );
}

/** Professional highlights — honest, verifiable stats only. */
export function Highlights() {
  return (
    <section aria-label="Professional highlights" className="relative">
      <div className="container-hv">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((highlight, index) => (
            <HighlightCard key={highlight.id} highlight={highlight} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
