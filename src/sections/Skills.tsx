import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Code2,
  Database,
  FormInput,
  GitBranch,
  Info,
  ShieldAlert,
  Users,
  Webhook,
} from 'lucide-react';
import { skillGroups } from '../data/skills';
import type { SkillGroup, SkillGroupId } from '../types';
import { SectionHeading } from '../components/common/SectionHeading';
import { Reveal } from '../components/animations/Reveal';
import { SpotlightCard } from '../components/common/SpotlightCard';
import { TechBadge } from '../components/common/TechBadge';
import { TechMarquee } from '../components/skills/TechMarquee';
import { cn } from '../utils/cn';

const groupIcons: Record<SkillGroupId, typeof Code2> = {
  frontend: Code2,
  state: Database,
  api: Webhook,
  forms: FormInput,
  tools: GitBranch,
  ai: ShieldAlert,
  professional: Users,
};

type Filter = 'all' | SkillGroupId;

const filters: Array<{ id: Filter; label: string }> = [
  { id: 'all', label: 'All' },
  ...skillGroups.map((group) => ({ id: group.id as Filter, label: group.filterLabel })),
];

function SkillGroupCard({ group }: { group: SkillGroup }) {
  const Icon = groupIcons[group.id];

  return (
    <SpotlightCard className="group flex h-full flex-col rounded-xl border border-line bg-surface/50 p-5 transition-colors duration-500 hover:border-accent/40">
      <div className="flex items-center justify-between">
        <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-elevated text-accent2 transition-colors duration-300 group-hover:border-accent/40 group-hover:text-accent">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="font-mono text-[10px] text-subtle">{String(group.items.length).padStart(2, '0')} items</span>
      </div>
      <h3 className="mt-4 font-display text-[15px] font-semibold tracking-tight text-foreground">{group.title}</h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{group.description}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {group.items.map((item) => (
          <TechBadge key={item} name={item} />
        ))}
      </div>
      {group.note && (
        <p className="mt-4 flex items-start gap-1.5 border-t border-line/70 pt-3 font-mono text-[10px] leading-relaxed text-subtle">
          <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
          {group.note}
        </p>
      )}
    </SpotlightCard>
  );
}

export function Skills() {
  const [filter, setFilter] = useState<Filter>('all');
  const visibleGroups = useMemo(
    () => (filter === 'all' ? skillGroups : skillGroups.filter((group) => group.id === filter)),
    [filter],
  );

  return (
    <section id="skills" className="relative py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <div className="container-hv">
        <SectionHeading
          label="04 / TECHNICAL EXPERTISE"
          title="The Technologies Behind My Work."
          description="A categorized view of the tools, libraries and practices I work with — with honest framing for project-level exposure."
        />

        <Reveal delay={0.1} className="mt-10">
          <TechMarquee />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
            {filters.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={isActive}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                    isActive
                      ? 'border-accent bg-accent text-white'
                      : 'border-line bg-surface/60 text-muted hover:border-accent/40 hover:text-foreground',
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleGroups.map((group) => (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <SkillGroupCard group={group} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1}>
          <p className="mt-6 font-mono text-[10px] leading-relaxed text-subtle">
            No skill percentages or ratings — proficiency is best demonstrated through the projects above.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
