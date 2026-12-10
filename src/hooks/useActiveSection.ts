import { useEffect, useState } from 'react';
import type { NavSectionId } from '../data/personal';

/**
 * Tracks which homepage section is currently in view using IntersectionObserver.
 * `routeKey` re-attaches observers when the route changes so sections found after
 * navigation are tracked again. Returns null when no tracked section is visible.
 */
export function useActiveSection(
  sectionIds: readonly NavSectionId[],
  routeKey?: string,
): NavSectionId | null {
  const [active, setActive] = useState<NavSectionId | null>('home');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id as NavSectionId);
          }
        }
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds, routeKey]);

  return active;
}
