import { useEffect, useMemo, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

interface Token {
  text: string;
  className: string;
}

const CODE_LINES: Token[][] = [
  [{ text: '// portfolio.ts', className: 'text-[#5b6b8c]' }],
  [],
  [
    { text: 'const ', className: 'text-[#c4b5fd]' },
    { text: 'hariharan', className: 'text-[#e2e8f0]' },
    { text: ' = {', className: 'text-[#8b9bb8]' },
  ],
  [
    { text: '  role', className: 'text-[#67e8f9]' },
    { text: ': ', className: 'text-[#8b9bb8]' },
    { text: '"Frontend Developer"', className: 'text-[#6ee7b7]' },
    { text: ',', className: 'text-[#8b9bb8]' },
  ],
  [
    { text: '  experience', className: 'text-[#67e8f9]' },
    { text: ': ', className: 'text-[#8b9bb8]' },
    { text: '3', className: 'text-[#fcd34d]' },
    { text: ',', className: 'text-[#8b9bb8]' },
  ],
  [
    { text: '  stack', className: 'text-[#67e8f9]' },
    { text: ': [', className: 'text-[#8b9bb8]' },
    { text: '"React"', className: 'text-[#6ee7b7]' },
    { text: ', ', className: 'text-[#8b9bb8]' },
    { text: '"TypeScript"', className: 'text-[#6ee7b7]' },
    { text: ', ', className: 'text-[#8b9bb8]' },
    { text: '"Redux"', className: 'text-[#6ee7b7]' },
    { text: '],', className: 'text-[#8b9bb8]' },
  ],
  [
    { text: '  focus', className: 'text-[#67e8f9]' },
    { text: ': ', className: 'text-[#8b9bb8]' },
    { text: '"Scalable enterprise UIs"', className: 'text-[#6ee7b7]' },
    { text: ',', className: 'text-[#8b9bb8]' },
  ],
  [
    { text: '  building', className: 'text-[#67e8f9]' },
    { text: ': ', className: 'text-[#8b9bb8]' },
    { text: '"SecurePulse AI"', className: 'text-[#6ee7b7]' },
    { text: ',', className: 'text-[#8b9bb8]' },
  ],
  [
    { text: '} ', className: 'text-[#8b9bb8]' },
    { text: 'satisfies', className: 'text-[#c4b5fd]' },
    { text: ' ', className: 'text-[#8b9bb8]' },
    { text: 'Developer', className: 'text-[#e2e8f0]' },
    { text: ';', className: 'text-[#8b9bb8]' },
  ],
];

const LINE_LENGTHS = CODE_LINES.map((line) =>
  line.reduce((sum, token) => sum + token.text.length, 0),
);
const TOTAL_CHARS = LINE_LENGTHS.reduce((sum, length) => sum + length + 1, 0);

const LINE_OFFSETS = LINE_LENGTHS.reduce<Array<{ start: number; end: number }>>((acc, length) => {
  const start = acc.length === 0 ? 0 : acc[acc.length - 1].end + 1;
  acc.push({ start, end: start + length });
  return acc;
}, []);

interface RenderedLine {
  parts: Token[];
  caret: boolean;
}

/** Pure helper: visible tokens and caret position for a given character count. */
function computeRenderedLines(charCount: number): RenderedLine[] {
  let remaining = charCount;
  return CODE_LINES.map((line, lineIndex) => {
    const parts: Token[] = [];
    for (const token of line) {
      if (remaining <= 0) break;
      parts.push({ text: token.text.slice(0, remaining), className: token.className });
      remaining -= token.text.length;
    }
    remaining -= 1; // newline
    const { start, end } = LINE_OFFSETS[lineIndex];
    return { parts, caret: charCount >= start && charCount <= end };
  });
}

/** Animated "portfolio.ts" editor with a lightweight typewriter effect. */
export function CodeEditor({ startDelay = 500 }: { startDelay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduceMotion = useReducedMotion();
  const [charCount, setCharCount] = useState(0);
  const [started, setStarted] = useState(false);

  const effectiveCount = reduceMotion ? TOTAL_CHARS : charCount;

  useEffect(() => {
    if (reduceMotion || !inView) return;
    const delay = window.setTimeout(() => setStarted(true), startDelay);
    return () => window.clearTimeout(delay);
  }, [inView, reduceMotion, startDelay]);

  useEffect(() => {
    if (!started || reduceMotion || charCount >= TOTAL_CHARS) return;
    const interval = window.setInterval(() => {
      setCharCount((current) => Math.min(current + 2, TOTAL_CHARS));
    }, 26);
    return () => window.clearInterval(interval);
  }, [started, reduceMotion, charCount]);

  const rendered = useMemo(() => computeRenderedLines(effectiveCount), [effectiveCount]);

  const done = effectiveCount >= TOTAL_CHARS;

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-xl border border-[#243047] bg-[#0b1120] shadow-[0_30px_80px_-30px_rgba(2,6,23,0.8)]"
      role="img"
      aria-label="Animated code editor showing a developer profile written in TypeScript"
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-[#1c2740] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <span className="font-mono text-[11px] text-[#8b9bb8]">portfolio.ts</span>
        <span className="rounded border border-[#2a3b5f] px-1.5 py-0.5 font-mono text-[9px] text-[#67e8f9]">
          TS
        </span>
      </div>

      {/* Code */}
      <div className="px-4 py-4 sm:px-5" aria-hidden="true">
        <pre className="overflow-x-auto font-mono text-[11px] leading-[1.75] sm:text-[12.5px]">
          <code>
            {rendered.map(({ parts, caret }, lineIndex) => (
              <div key={lineIndex} className="whitespace-pre">
                {parts.length === 0
                  ? '\u00A0'
                  : parts.map((part, partIndex) => (
                      <span key={partIndex} className={part.className}>
                        {part.text}
                      </span>
                    ))}
                {caret && !done && (
                  <span className="ml-px inline-block h-[1.1em] w-[6px] translate-y-[2px] animate-blink bg-[#67e8f9]" />
                )}
              </div>
            ))}
            {done && (
              <div className="whitespace-pre">
                <span className="ml-px inline-block h-[1.1em] w-[6px] translate-y-[2px] animate-blink bg-[#67e8f9]" />
              </div>
            )}
          </code>
        </pre>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between border-t border-[#1c2740] px-4 py-1.5 font-mono text-[9px] text-[#5b6b8c]">
        <span>TypeScript · strict</span>
        <span className="flex items-center gap-1 text-[#34d399]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" aria-hidden="true" /> no errors
        </span>
      </div>
    </div>
  );
}
