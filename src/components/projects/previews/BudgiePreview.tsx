import { motion, useReducedMotion } from 'motion/react';
import { PreviewFrame, type PreviewPalette } from './PreviewFrame';

const palette: PreviewPalette = {
  bg: '#f8faff',
  bar: '#eef2ff',
  border: '#dbe3ff',
  text: '#1e1b4b',
  muted: '#64748b',
  accent: '#4f46e5',
};

const STATS = [
  { label: 'Employees', value: '248' },
  { label: 'Appraisals', value: '64' },
  { label: 'Approvals', value: '12' },
];

const BARS = [
  { label: 'HR', height: '52%' },
  { label: 'ENG', height: '86%' },
  { label: 'OPS', height: '64%' },
  { label: 'FIN', height: '44%' },
  { label: 'QA', height: '72%' },
];

const ROWS = [
  { name: 'A. Kumar', dept: 'Engineering', status: 'Approved', color: '#059669' },
  { name: 'S. Iyer', dept: 'Human Resources', status: 'In review', color: '#d97706' },
  { name: 'R. Menon', dept: 'Operations', status: 'Pending', color: '#0284c7' },
];

/** Enterprise HRMS / PMS dashboard preview for Budgie 3.0. */
export function BudgiePreview({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <PreviewFrame
      label="budgie / performance / overview"
      description="Budgie 3.0 HRMS performance dashboard with appraisal workflow status"
      palette={palette}
      className={className}
    >
      <div aria-hidden="true">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-semibold text-[#1e1b4b]">Performance Management</p>
            <p className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.16em] text-[#64748b]">
              Appraisal cycle · FY overview
            </p>
          </div>
          <span className="rounded-full bg-[#4f46e5] px-2 py-1 font-mono text-[7px] text-white">PMS · v3.0</span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {STATS.map((stat) => (
            <div key={stat.label} className="rounded-lg border border-[#dbe3ff] bg-white p-2">
              <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-[#64748b]">{stat.label}</p>
              <p className="mt-1 font-display text-sm font-semibold leading-none text-[#1e1b4b]">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg border border-[#dbe3ff] bg-white p-2.5">
            <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-[#64748b]">Workforce by unit</p>
            <div className="mt-2 flex h-[52px] items-end gap-1.5">
              {BARS.map((bar) => (
                <div key={bar.label} className="flex flex-1 flex-col items-center gap-1">
                  <motion.span
                    className="w-full rounded-sm bg-gradient-to-t from-[#4f46e5] to-[#818cf8]"
                    style={{ height: bar.height }}
                    initial={reduceMotion ? undefined : { scaleY: 0, transformOrigin: 'bottom' }}
                    whileInView={reduceMotion ? undefined : { scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <span className="font-mono text-[6px] text-[#94a3b8]">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#dbe3ff] bg-white p-2.5">
            <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-[#64748b]">Appraisal workflow</p>
            <div className="mt-2 space-y-1.5">
              {['Self assessment', 'Manager review', 'HR approval'].map((step, index) => (
                <div key={step} className="flex items-center gap-1.5">
                  <span
                    className={`grid h-3 w-3 place-items-center rounded-full font-mono text-[6px] ${
                      index < 2 ? 'bg-[#4f46e5] text-white' : 'border border-[#c7d2fe] text-[#64748b]'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className="text-[8px] text-[#475569]">{step}</span>
                  <span className="ml-auto font-mono text-[6px] text-[#94a3b8]">
                    {index < 2 ? 'done' : 'active'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-2 overflow-hidden rounded-lg border border-[#dbe3ff] bg-white">
          {ROWS.map((row, index) => (
            <div
              key={row.name}
              className={`flex items-center gap-2 px-2.5 py-1.5 ${index > 0 ? 'border-t border-[#eef2ff]' : ''}`}
            >
              <span className="grid h-4 w-4 place-items-center rounded-full bg-[#eef2ff] font-mono text-[7px] text-[#4f46e5]">
                {row.name.charAt(0)}
              </span>
              <span className="text-[8px] font-medium text-[#1e1b4b]">{row.name}</span>
              <span className="hidden text-[7px] text-[#94a3b8] sm:inline">{row.dept}</span>
              <span
                className="ml-auto rounded-full px-1.5 py-px font-mono text-[6px]"
                style={{ color: row.color, backgroundColor: `${row.color}14`, border: `1px solid ${row.color}2e` }}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </PreviewFrame>
  );
}
