import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowDown, Mail } from 'lucide-react';
import { personal } from '../data/personal';
import { Button } from '../components/common/Button';
import { Magnetic } from '../components/common/Magnetic';
import { ResumeButton } from '../components/common/ResumeButton';
import { LinkedInIcon } from '../components/common/BrandIcons';
import { HeroVisual } from '../components/hero/HeroVisual';
import { EASE_SOFT } from '../utils/motion';
import { scrollToSection } from '../utils/scroll';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE_SOFT } },
};

function RoleRotator() {
  const roles = personal.hero.roles;
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [reduceMotion, roles.length]);

  const current = roles[index];

  return (
    <span className="inline-flex items-center" aria-hidden="true">
      <span className="relative inline-flex h-[1.5em] items-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={current}
            initial={reduceMotion ? false : { y: '110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-110%', opacity: 0 }}
            transition={{ duration: 0.38, ease: EASE_SOFT }}
            className="text-gradient inline-block font-semibold"
          >
            {current}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const spotX = useMotionValue(-500);
  const spotY = useMotionValue(-500);
  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${spotX}px ${spotY}px, color-mix(in srgb, var(--accent) 9%, transparent), transparent 70%)`;
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const visualParallax = useTransform(scrollYProgress, [0, 1], [0, 56]);

  useEffect(() => {
    spotX.set(window.innerWidth * 0.72);
    spotY.set(window.innerHeight * 0.3);
  }, [spotX, spotY]);

  const handleSpotlight = (event: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    spotX.set(event.clientX - rect.left);
    spotY.set(event.clientY - rect.top);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleSpotlight}
      className="relative flex min-h-svh flex-col justify-center overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-36"
      aria-label="Introduction"
    >
      {/* Background layers */}
      <div aria-hidden="true" className="grid-pattern mask-radial absolute inset-0 -z-10 opacity-70" />
      <motion.div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: spotlight }} />
      <div
        aria-hidden="true"
        className="absolute -top-32 right-[-10%] -z-10 h-[420px] w-[420px] rounded-full bg-accent3/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-20%] left-[-12%] -z-10 h-[380px] w-[380px] rounded-full bg-accent2/10 blur-[120px]"
      />

      <div className="container-hv relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* Copy */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted backdrop-blur sm:text-[11px]">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent2" />
              </span>
              {personal.hero.label}
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mt-6 font-display text-[clamp(2.7rem,7vw,4.9rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-foreground"
          >
            <span className="block">{personal.hero.greeting}</span>
            <span className="text-gradient mt-1 inline-block pb-1">{personal.name}.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-3 flex items-center gap-3 font-display text-xl tracking-tight text-foreground/90 sm:text-2xl"
          >
            <span aria-hidden="true" className="font-mono text-accent2">
              &gt;
            </span>
            <RoleRotator />
            <span className="sr-only">
              Frontend Developer, React.js Developer, TypeScript Developer, AI Application Developer, UI Engineering
              Enthusiast
            </span>
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl font-display text-lg leading-snug text-foreground/85 sm:text-xl"
          >
            {personal.hero.tagline}
          </motion.p>

          <motion.p variants={itemVariants} className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {personal.hero.description}
          </motion.p>

          <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button size="lg" onClick={() => scrollToSection('projects')}>
                Explore My Work
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Magnetic>
            <Magnetic>
              <ResumeButton size="lg" variant="secondary" />
            </Magnetic>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-subtle">Find me</span>
            <span aria-hidden="true" className="h-px w-8 bg-line" />
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-300 hover:text-foreground"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-300 hover:text-foreground"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email
            </a>
          </motion.div>
        </motion.div>

        {/* Visual */}
        <motion.div
          className="relative"
          style={reduceMotion ? undefined : { y: visualParallax }}
        >
          <HeroVisual />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-subtle md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        aria-hidden="true"
      >
        <span className="h-8 w-[19px] rounded-full border border-line p-[3px]">
          <motion.span
            className="block h-1.5 w-[3px] rounded-full bg-accent2"
            animate={reduceMotion ? undefined : { y: [0, 12, 0], opacity: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.3em]">scroll</span>
      </motion.div>
    </section>
  );
}
