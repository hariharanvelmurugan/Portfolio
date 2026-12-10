import type { Expertise, Highlight } from '../types';

export const highlights: Highlight[] = [
  {
    id: 'experience',
    value: 2,
    suffix: '+',
    label: 'Years of Experience',
    description: 'Professional frontend development in enterprise application environments.',
    icon: 'experience',
  },
  {
    id: 'projects',
    value: 5,
    suffix: '',
    label: 'Featured Projects',
    description: 'Enterprise platforms, booking systems and an AI security product.',
    icon: 'projects',
  },
  {
    id: 'enterprise',
    label: 'Enterprise Application Development',
    description: 'HRMS, project management and ticketing platforms used across business units.',
    icon: 'enterprise',
  },
  {
    id: 'ai',
    label: 'AI & Cybersecurity Experience',
    description: 'Collaborative hackathon work on an AI-powered application security platform.',
    icon: 'ai',
  },
];

export const expertise: Expertise[] = [
  {
    icon: 'architecture',
    title: 'Frontend Architecture',
    description: 'Scalable component structures, clean separation of concerns and maintainable codebases.',
  },
  {
    icon: 'responsive',
    title: 'Responsive UI Development',
    description: 'Interfaces that feel intentional and consistent from small phones to large displays.',
  },
  {
    icon: 'api',
    title: 'REST API Integration',
    description: 'Reliable data fetching with RTK Query and Axios, including caching and error handling.',
  },
  {
    icon: 'performance',
    title: 'Performance Optimization',
    description: 'Lazy loading, memoization and efficient state updates for smooth experiences.',
  },
  {
    icon: 'state',
    title: 'State Management',
    description: 'Predictable Redux Toolkit stores that scale with complex enterprise workflows.',
  },
  {
    icon: 'rbac',
    title: 'Role-Based Access Control',
    description: 'Permissions and module-level access wired into real application workflows.',
  },
];

export const hackathon = {
  label: '06 / INNOVATION',
  heading: 'Building Beyond Traditional Frontend Development.',
  event: 'HEPL Coding Hackathon 2.0',
  project: 'SecurePulse AI',
  projectSlug: 'securepulse-ai',
  team: 'The High Five (T017)',
  description:
    'Participated in a collaborative hackathon project focused on building an intelligent application security assessment platform that combines automated security scanning, vulnerability intelligence and AI-powered contextual analysis.',
  highlights: [
    'Artificial Intelligence',
    'Cybersecurity',
    'Enterprise Innovation',
    'Team Collaboration',
    'Rapid Application Development',
    'Modern Frontend Engineering',
  ],
} as const;
