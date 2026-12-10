import type { ProcessStep } from '../types';

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand',
    description: 'Analyze business requirements, user needs and application workflows.',
    icon: 'understand',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Translate requirements into scalable and responsive user interfaces.',
    icon: 'design',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Build reusable components using modern frontend technologies and clean architecture.',
    icon: 'develop',
  },
  {
    number: '04',
    title: 'Integrate',
    description: 'Connect REST APIs, implement state management and handle application workflows.',
    icon: 'integrate',
  },
  {
    number: '05',
    title: 'Optimize',
    description: 'Improve application performance, accessibility and maintainability.',
    icon: 'optimize',
  },
  {
    number: '06',
    title: 'Deliver',
    description: 'Collaborate with teams, validate functionality and support reliable application releases.',
    icon: 'deliver',
  },
];
