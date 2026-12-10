import { Fragment } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  Database,
  GitBranch,
  MonitorSmartphone,
  ScanSearch,
  Server,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { EASE_SOFT } from '../../utils/motion';

interface Stage {
  id: string;
  tag: string;
  label: string;
  icon: LucideIcon;
  items: string[];
  highlight?: boolean;
}

const stages: Stage[] = [
  {
    id: 'inputs',
    tag: '01',
    label: 'Scan Inputs',
    icon: GitBranch,
    items: ['GitHub repositories', 'GitLab repositories', 'ZIP source upload', 'Deployed URLs'],
  },
  {
    id: 'client',
    tag: '02',
    label: 'Frontend Client',
    icon: MonitorSmartphone,
    items: ['React.js', 'TypeScript', 'Vite'],
  },
  {
    id: 'api',
    tag: '03',
    label: 'REST API',
    icon: Server,
    items: ['FastAPI', 'Scan orchestration'],
  },
  {
    id: 'engine',
    tag: '04',
    label: 'Hybrid Analysis',
    icon: ScanSearch,
    items: ['Open-source scanners', 'OSV intelligence', 'Custom rules · AST · Regex', 'LLM contextual review'],
    highlight: true,
  },
  {
    id: 'output',
    tag: '05',
    label: 'Data & Reports',
    icon: Database,
    items: ['MongoDB persistence', 'CWE-mapped findings', 'Readiness scores', 'PDF & Excel export'],
  },
];

/** Animated, accessible high-level architecture flow for a case study. */
export function ArchitectureDiagram() {
  const reduceMotion = useReducedMotion();

  return (
    <figure className="rounded-2xl border border-line bg-surface/40 p-5 sm:p-6">
      <figcaption className="sr-only">
        High-level system architecture: scan inputs flow through the React frontend and FastAPI
        orchestration into the hybrid analysis engine, with results persisted in MongoDB and
        exported as findings, readiness scores and reports.
      </figcaption>

      <div className="flex flex-col lg:flex-row lg:items-stretch">
        {stages.map(({ id, tag, label, icon: Icon, items, highlight }, index) => (
          <Fragment key={id}>
            <motion.div
              className={`relative flex-1 basis-0 rounded-xl border p-3.5 ${
                highlight
                  ? 'border-accent3/40 bg-accent3/[0.06]'
                  : 'border-line bg-elevated/60'
              }`}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.09, ease: EASE_SOFT }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`grid h-8 w-8 place-items-center rounded-lg border ${
                    highlight
                      ? 'border-accent3/30 bg-accent3/10 text-accent3'
                      : 'border-line bg-surface text-accent2'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-[9px] tracking-[0.2em] text-subtle">{tag}</span>
              </div>
              <h4 className="mt-3 font-display text-[13px] font-semibold tracking-tight text-foreground">
                {label}
              </h4>
              <ul className="mt-2 space-y-1.5">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-1.5 text-[11px] leading-snug text-muted">
                    <span
                      aria-hidden="true"
                      className="mt-[5px] h-1 w-1 shrink-0 rounded-full bg-accent2/70"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {index < stages.length - 1 && (
              <div
                aria-hidden="true"
                className="flex items-center justify-center py-1.5 text-accent2/60 lg:px-1.5 lg:py-0"
              >
                <span className="flex flex-col items-center gap-1 lg:hidden">
                  <span className="flow-line-v h-3 w-px" />
                  <ArrowDown className="h-3.5 w-3.5" />
                </span>
                <span className="hidden items-center gap-1 lg:flex">
                  <span className="flow-line h-px w-3" />
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            )}
          </Fragment>
        ))}
      </div>

      <p className="mt-5 font-mono text-[10px] leading-relaxed text-subtle">
        High-level overview of the collaborative system design — implementation details that are
        confidential to the team are not shown.
      </p>
    </figure>
  );
}
