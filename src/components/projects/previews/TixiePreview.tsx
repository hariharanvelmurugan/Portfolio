import { CheckCircle2 } from 'lucide-react';
import { PreviewFrame, type PreviewPalette } from './PreviewFrame';

const palette: PreviewPalette = {
  bg: '#ffffff',
  bar: '#f0fdfa',
  border: '#d5eee9',
  text: '#0f172a',
  muted: '#64748b',
  accent: '#0d9488',
};

const TICKETS = [
  { id: '#T-1042', title: 'Login failure on SSO', priority: 'High', pColor: '#ea580c', status: 'Open', sColor: '#0284c7' },
  { id: '#T-1039', title: 'Payment retry issue', priority: 'Medium', pColor: '#d97706', status: 'In progress', sColor: '#7c3aed' },
  { id: '#T-1031', title: 'Refund status query', priority: 'Low', pColor: '#059669', status: 'Resolved', sColor: '#059669' },
];

const CSAT_RADIUS = 20;
const CSAT_CIRCUMFERENCE = 2 * Math.PI * CSAT_RADIUS;

/** Support operations dashboard preview for Tixie. */
export function TixiePreview({ className }: { className?: string }) {
  return (
    <PreviewFrame
      label="tixie / support / overview"
      description="Tixie support operations dashboard with ticket list, priorities and CSAT score"
      palette={palette}
      className={className}
    >
      <div aria-hidden="true">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-semibold text-[#0f172a]">Support Overview</p>
            <p className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.16em] text-[#64748b]">
              Ticket operations
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-full border border-[#d5eee9] bg-white px-2 py-1 font-mono text-[7px] text-[#0d9488]">
            <span className="h-1 w-1 rounded-full bg-[#0d9488]" /> live queue
          </span>
        </div>

        <div className="mt-2.5 flex items-center gap-1">
          {['All', 'Open', 'In progress', 'Escalated'].map((filter, index) => (
            <span
              key={filter}
              className={`rounded-full px-1.5 py-0.5 font-mono text-[6.5px] ${
                index === 0
                  ? 'bg-[#0d9488] text-white'
                  : 'border border-[#d5eee9] bg-[#f0fdfa] text-[#64748b]'
              }`}
            >
              {filter}
            </span>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-[1.45fr_1fr] gap-2">
          <div className="overflow-hidden rounded-lg border border-[#d5eee9] bg-white">
            {TICKETS.map((ticket, index) => (
              <div
                key={ticket.id}
                className={`flex items-center gap-2 px-2 py-1.5 ${index > 0 ? 'border-t border-[#eef7f5]' : ''}`}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[8px] font-medium text-[#0f172a]">{ticket.title}</p>
                  <p className="mt-0.5 font-mono text-[6.5px] text-[#94a3b8]">{ticket.id}</p>
                </div>
                <span
                  className="rounded-full px-1.5 py-px font-mono text-[6px]"
                  style={{ color: ticket.pColor, backgroundColor: `${ticket.pColor}12`, border: `1px solid ${ticket.pColor}2b` }}
                >
                  {ticket.priority}
                </span>
                <span className="hidden w-12 text-right font-mono text-[6px] sm:inline" style={{ color: ticket.sColor }}>
                  {ticket.status}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-[#d5eee9] bg-[#f0fdfa] p-2">
            <p className="font-mono text-[6.5px] uppercase tracking-[0.12em] text-[#64748b]">CSAT score</p>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="relative grid h-11 w-11 place-items-center">
                <svg viewBox="0 0 48 48" className="h-full w-full -rotate-90">
                  <circle cx="24" cy="24" r={CSAT_RADIUS} fill="none" stroke="#d5eee9" strokeWidth="4.5" />
                  <circle
                    cx="24"
                    cy="24"
                    r={CSAT_RADIUS}
                    fill="none"
                    stroke="#0d9488"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeDasharray={CSAT_CIRCUMFERENCE}
                    strokeDashoffset={CSAT_CIRCUMFERENCE * 0.08}
                  />
                </svg>
                <span className="absolute font-display text-[9px] font-semibold text-[#0f172a]">92%</span>
              </div>
              <div className="space-y-0.5">
                <p className="flex items-center gap-1 text-[7px] text-[#0f766e]">
                  <CheckCircle2 className="h-2.5 w-2.5" /> Positive
                </p>
                <p className="font-mono text-[6px] text-[#94a3b8]">last 30 days</p>
              </div>
            </div>
            <div className="mt-2 border-t border-[#d5eee9] pt-1.5">
              <p className="font-mono text-[6px] uppercase tracking-[0.12em] text-[#64748b]">Assigned</p>
              <div className="mt-1 flex -space-x-1">
                {['#0d9488', '#0284c7', '#7c3aed'].map((color) => (
                  <span
                    key={color}
                    className="grid h-3.5 w-3.5 place-items-center rounded-full border border-white text-[5.5px] font-semibold text-white"
                    style={{ backgroundColor: color }}
                  />
                ))}
                <span className="grid h-3.5 w-3.5 place-items-center rounded-full border border-[#d5eee9] bg-white text-[5.5px] font-semibold text-[#64748b]">
                  +4
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between rounded-lg border border-[#d5eee9] bg-white px-2 py-1.5">
          <span className="flex items-center gap-1 font-mono text-[6.5px] text-[#64748b]">
            <span className="h-1 w-1 rounded-full bg-[#0d9488]" /> Escalation alerts enabled
          </span>
          <span className="rounded-full bg-[#ccfbf1] px-1.5 py-px font-mono text-[6px] text-[#0f766e]">
            3 rules
          </span>
        </div>
      </div>
    </PreviewFrame>
  );
}
