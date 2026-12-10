import { motion, useReducedMotion } from 'motion/react';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { PreviewFrame, type PreviewPalette } from './PreviewFrame';

const palette: PreviewPalette = {
  bg: '#041614',
  bar: '#062723',
  border: '#0d3b35',
  text: '#ccfbf1',
  muted: '#5f8f88',
  accent: '#2dd4bf',
};

const SEVERITIES = [
  { label: 'Critical', count: 2, color: '#dc2626', width: '16%' },
  { label: 'High', count: 5, color: '#ea580c', width: '34%' },
  { label: 'Medium', count: 9, color: '#d97706', width: '58%' },
  { label: 'Low', count: 12, color: '#059669', width: '78%' },
];

const FINDINGS = [
  { file: 'src/api/auth.ts:L42', issue: 'Hardcoded secret', severity: 'Critical', color: '#dc2626' },
  { file: 'app/views.py:L118', issue: 'SQL injection risk', severity: 'High', color: '#ea580c' },
  { file: 'ai/prompts.ts:L27', issue: 'Missing AI guardrails', severity: 'Medium', color: '#d97706' },
];

const RADIUS = 30;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Cybersecurity-themed scan dashboard preview for SecurePulse AI. */
export function SecurePulsePreview({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <PreviewFrame
      label="securepulse.ai / scan / overview"
      description="SecurePulse AI security dashboard with readiness gauge and vulnerability findings"
      palette={palette}
      className={className}
    >
      <div aria-hidden="true">
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-[#0d3b35] text-[#2dd4bf]">
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="text-[10px] font-semibold leading-none text-[#ccfbf1]">SecurePulse AI</p>
              <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.16em] text-[#5f8f88]">
                Security posture checker
              </p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-[#0d3b35] bg-[#062723] px-2 py-1 font-mono text-[7px] text-[#2dd4bf]">
            <span className="h-1 w-1 animate-pulse rounded-full bg-[#2dd4bf]" />
            scanning · 68%
          </span>
        </div>

        {/* Gauge + severities */}
        <div className="mt-3 grid grid-cols-[auto_1fr] gap-2">
          <div className="relative overflow-hidden rounded-lg border border-[#0d3b35] bg-[#062723] p-3">
            {!reduceMotion && (
              <motion.span
                className="pointer-events-none absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-[#2dd4bf]/15 to-transparent"
                animate={{ y: ['-40%', '340%'] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'linear' }}
              />
            )}
            <div className="relative mx-auto grid h-[76px] w-[76px] place-items-center">
              <svg viewBox="0 0 76 76" className="h-full w-full -rotate-90">
                <circle cx="38" cy="38" r={RADIUS} fill="none" stroke="#0d3b35" strokeWidth="5" />
                <motion.circle
                  cx="38"
                  cy="38"
                  r={RADIUS}
                  fill="none"
                  stroke="#2dd4bf"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  initial={reduceMotion ? { strokeDashoffset: CIRCUMFERENCE * 0.18 } : { strokeDashoffset: CIRCUMFERENCE }}
                  whileInView={{ strokeDashoffset: CIRCUMFERENCE * 0.18 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                />
              </svg>
              <span className="absolute text-center">
                <span className="block font-display text-lg font-semibold leading-none text-[#ccfbf1]">82</span>
                <span className="mt-0.5 block font-mono text-[6px] uppercase tracking-[0.16em] text-[#5f8f88]">
                  readiness
                </span>
              </span>
            </div>
            <p className="mt-1.5 text-center font-mono text-[7px] text-[#5f8f88]">Score · illustrative</p>
          </div>

          <div className="rounded-lg border border-[#0d3b35] bg-[#062723] p-2.5">
            <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-[#5f8f88]">Findings by severity</p>
            <div className="mt-2 space-y-1.5">
              {SEVERITIES.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="w-11 text-[8px] text-[#9fc7c0]">{item.label}</span>
                  <span className="h-1 flex-1 overflow-hidden rounded-full bg-[#0d3b35]">
                    <motion.span
                      className="block h-full rounded-full"
                      style={{ backgroundColor: item.color }}
                      initial={reduceMotion ? { width: item.width } : { width: 0 }}
                      whileInView={{ width: item.width }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
                    />
                  </span>
                  <span className="w-3 text-right font-mono text-[8px] text-[#ccfbf1]">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Findings table */}
        <div className="mt-2 overflow-hidden rounded-lg border border-[#0d3b35] bg-[#062723]">
          <div className="flex items-center justify-between border-b border-[#0d3b35] px-2.5 py-1.5">
            <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-[#5f8f88]">Latest findings</p>
            <span className="flex items-center gap-1 font-mono text-[7px] text-[#2dd4bf]">
              <Sparkles className="h-2.5 w-2.5" /> AI analysis
            </span>
          </div>
          {FINDINGS.map((finding, index) => (
            <div
              key={finding.file}
              className={`flex items-center justify-between gap-2 px-2.5 py-1.5 ${index > 0 ? 'border-t border-[#0d3b35]/60' : ''}`}
            >
              <div className="min-w-0">
                <p className="truncate font-mono text-[8px] text-[#9fc7c0]">{finding.file}</p>
                <p className="mt-0.5 text-[8px] text-[#5f8f88]">{finding.issue}</p>
              </div>
              <span
                className="shrink-0 rounded-full px-1.5 py-px font-mono text-[7px]"
                style={{
                  color: finding.color,
                  backgroundColor: `${finding.color}1a`,
                  border: `1px solid ${finding.color}33`,
                }}
              >
                {finding.severity}
              </span>
            </div>
          ))}
        </div>

        {/* Scan progress */}
        <div className="mt-2 flex items-center gap-2">
          <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-[#5f8f88]">Scan progress</span>
          <span className="h-1 flex-1 overflow-hidden rounded-full bg-[#0d3b35]">
            <motion.span
              className="block h-full rounded-full bg-gradient-to-r from-[#2dd4bf] to-[#5eead4]"
              initial={reduceMotion ? { width: '68%' } : { width: '4%' }}
              whileInView={{ width: '68%' }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.5 }}
            />
          </span>
          <span className="font-mono text-[7px] text-[#2dd4bf]">68%</span>
        </div>
      </div>
    </PreviewFrame>
  );
}
