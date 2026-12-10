import { marqueeTech } from '../../data/skills';
import { TechIcon } from '../common/TechIcon';
import { cn } from '../../utils/cn';

function MarqueeRow({ reverse = false }: { reverse?: boolean }) {
  const items = [...marqueeTech, ...marqueeTech];

  return (
    <div className="marquee-mask overflow-hidden" aria-hidden="true">
      <div
        className={cn(
          'flex w-max items-center gap-2.5 py-2 hover:[animation-play-state:paused]',
          reverse ? 'marquee-track-reverse' : 'marquee-track',
        )}
      >
        {items.map((tech, index) => (
          <span
            key={`${tech}-${index}`}
            className="flex items-center gap-2 rounded-full border border-line bg-surface/50 px-3.5 py-1.5"
          >
            <TechIcon name={tech} className="h-3.5 w-3.5" />
            <span className="whitespace-nowrap font-mono text-[11px] text-muted">{tech}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Animated technology marquee — two rows moving in opposite directions. */
export function TechMarquee() {
  return (
    <div className="space-y-1.5">
      <MarqueeRow />
      <MarqueeRow reverse />
    </div>
  );
}
