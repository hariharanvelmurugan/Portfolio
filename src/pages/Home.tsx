import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Hero } from '../sections/Hero';
import { Highlights } from '../sections/Highlights';
import { About } from '../sections/About';
import { Experience } from '../sections/Experience';
import { Projects } from '../sections/Projects';
import { Skills } from '../sections/Skills';
import { DevelopmentProcess } from '../sections/DevelopmentProcess';
import { Hackathon } from '../sections/Hackathon';
import { Education } from '../sections/Education';
import { Contact } from '../sections/Contact';
import { usePageMeta } from '../hooks/usePageMeta';
import { scrollToSection } from '../utils/scroll';

const TITLE = 'Hariharan V | Frontend Developer | React & TypeScript';
const DESCRIPTION =
  'Hariharan V is a Frontend Developer with 2 years of experience building scalable enterprise web applications using React.js, TypeScript, Redux Toolkit and modern frontend technologies, with collaborative project experience in AI and cybersecurity.';

export function Home() {
  const location = useLocation();
  const navigate = useNavigate();

  usePageMeta({ title: TITLE, description: DESCRIPTION, path: '/' });

  // Section links clicked from other routes arrive as router state; deep links
  // with a hash (#contact) are handled after the sections have mounted.
  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    const hashTarget = location.hash ? location.hash.slice(1) : null;
    const target = state?.scrollTo ?? hashTarget;
    if (!target) return;
    const timer = window.setTimeout(() => {
      scrollToSection(target);
      navigate(location.pathname, { replace: true, state: null });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [location.state, location.hash, location.pathname, navigate]);

  return (
    <>
      <Hero />
      <Highlights />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <DevelopmentProcess />
      <Hackathon />
      <Education />
      <Contact />
    </>
  );
}
