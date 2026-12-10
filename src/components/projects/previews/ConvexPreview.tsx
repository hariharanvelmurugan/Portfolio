import { PreviewFrame, type PreviewPalette } from './PreviewFrame';

const palette: PreviewPalette = {
  bg: '#120b2e',
  bar: '#1a1140',
  border: '#2e2160',
  text: '#ede9fe',
  muted: '#8b83b8',
  accent: '#a78bfa',
};

const COLUMNS = [
  {
    title: 'To do',
    count: 2,
    cards: [
      { tag: 'EPIC', tagColor: '#a78bfa', title: 'Billing revamp', bar: 'w-1/4' },
      { tag: 'TASK', tagColor: '#60a5fa', title: 'SSO edge cases', bar: 'w-1/6' },
    ],
  },
  {
    title: 'In progress',
    count: 2,
    cards: [
      { tag: 'STORY', tagColor: '#f472b6', title: 'Sprint board filters', bar: 'w-1/2' },
      { tag: 'TASK', tagColor: '#60a5fa', title: 'Scrum log export', bar: 'w-2/3' },
    ],
  },
  {
    title: 'Done',
    count: 2,
    cards: [
      { tag: 'BUG', tagColor: '#fbbf24', title: 'Fix avatar upload', bar: 'w-full' },
      { tag: 'STORY', tagColor: '#f472b6', title: 'Team roles UI', bar: 'w-full' },
    ],
  },
];

/** Kanban project board preview for Convex. */
export function ConvexPreview({ className }: { className?: string }) {
  return (
    <PreviewFrame
      label="convex / workspace / sprint-board"
      description="Convex agile project board with kanban columns for epics, stories and tasks"
      palette={palette}
      className={className}
    >
      <div aria-hidden="true">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-semibold text-[#ede9fe]">Sprint Board</p>
            <p className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.16em] text-[#8b83b8]">
              Agile · Waterfall ready
            </p>
          </div>
          <span className="rounded-full border border-[#2e2160] bg-[#1a1140] px-2 py-1 font-mono text-[7px] text-[#a78bfa]">
            Sprint 14 · 68%
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {COLUMNS.map((column) => (
            <div key={column.title} className="rounded-lg border border-[#2e2160] bg-[#1a1140] p-1.5">
              <div className="flex items-center justify-between px-0.5">
                <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-[#8b83b8]">
                  {column.title}
                </span>
                <span className="grid h-3 w-3 place-items-center rounded-full bg-[#2e2160] text-[6px] text-[#a78bfa]">
                  {column.count}
                </span>
              </div>
              <div className="mt-1.5 space-y-1.5">
                {column.cards.map((card) => (
                  <div key={card.title} className="rounded-md border border-[#2e2160] bg-[#221552] p-1.5">
                    <span
                      className="rounded px-1 py-px font-mono text-[6px]"
                      style={{ color: card.tagColor, backgroundColor: `${card.tagColor}1f` }}
                    >
                      {card.tag}
                    </span>
                    <p className="mt-1 text-[7.5px] leading-snug text-[#d8d2f5]">{card.title}</p>
                    <div className="mt-1.5 h-0.5 overflow-hidden rounded-full bg-[#2e2160]">
                      <span className={`block h-full rounded-full bg-[#a78bfa] ${card.bar}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2 flex items-center gap-2">
          <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-[#8b83b8]">Sprint progress</span>
          <span className="h-1 flex-1 overflow-hidden rounded-full bg-[#2e2160]">
            <span className="block h-full w-[68%] rounded-full bg-gradient-to-r from-[#a78bfa] to-[#60a5fa]" />
          </span>
          <span className="font-mono text-[7px] text-[#a78bfa]">68%</span>
        </div>
      </div>
    </PreviewFrame>
  );
}
