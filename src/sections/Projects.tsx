import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { projects, projectCategories } from '../data/projects';
import type { Project, ProjectCategory } from '../types';
import { SectionHeading } from '../components/common/SectionHeading';
import { Reveal } from '../components/animations/Reveal';
import { ProjectCard } from '../components/projects/ProjectCard';
import { cn } from '../utils/cn';

type Filter = 'All Projects' | ProjectCategory;

export function Projects() {
  const [filter, setFilter] = useState<Filter>('All Projects');

  const filtered = useMemo<Project[]>(
    () => (filter === 'All Projects' ? projects : projects.filter((project) => project.categories.includes(filter))),
    [filter],
  );

  return (
    <section id="projects" className="relative py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <div className="container-hv">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            label="03 / SELECTED WORK"
            title="Real Projects. Real Problems. Meaningful Solutions."
            description="A collection of enterprise applications, intelligent platforms and digital experiences built using modern frontend technologies."
          />
        </div>

        {/* Filters */}
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const isActive = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={isActive}
                  className={cn(
                    'relative rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                    isActive
                      ? 'border-accent bg-accent text-white'
                      : 'border-line bg-surface/60 text-muted hover:border-accent/40 hover:text-foreground',
                  )}
                >
                  {category}
                </button>
              );
            })}
            <span className="ml-auto hidden font-mono text-[11px] text-subtle sm:block" aria-live="polite">
              {filtered.length} of {projects.length} projects
            </span>
          </div>
        </Reveal>

        {/* Grid */}
        <motion.div layout className="mt-8 grid gap-5 lg:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} featured={project.featured} />
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1}>
          <p className="mt-8 font-mono text-[11px] leading-relaxed text-subtle">
            * Some project previews are illustrative concept views. Confidential enterprise details are not shown.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
