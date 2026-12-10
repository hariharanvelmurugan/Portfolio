import type { ExperienceItem } from '../types';

export const experience: ExperienceItem[] = [
  {
    id: 'hepl',
    kind: 'role',
    role: 'Frontend Developer — React.js',
    company: 'HEPL',
    period: 'June 2024 – Present',
    location: 'Tamil Nadu, India',
    summary:
      'Building and maintaining enterprise web applications with React.js, Redux Toolkit, TypeScript and Material UI across HRMS and performance management modules.',
    responsibilities: [
      'Developed and maintained enterprise-level web applications using React.js, Redux Toolkit, TypeScript and Material UI.',
      'Built reusable and responsive UI components to improve code maintainability and development efficiency.',
      'Integrated RESTful APIs using RTK Query and Axios with optimized data fetching and caching strategies.',
      'Implemented Role-Based Access Control to manage user permissions across multiple application modules.',
      'Collaborated with backend developers, QA engineers and business stakeholders to deliver high-quality features.',
      'Developed dynamic forms using Formik and Yup with client-side validation.',
      'Optimized application performance through lazy loading, component optimization and efficient state management.',
      'Contributed to HRMS and Performance Management System modules used across multiple business units.',
      'Participated in the development of an AI-powered application security assessment platform during a company hackathon.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Redux Toolkit',
      'RTK Query',
      'Material UI',
      'Next.js',
      'REST APIs',
      'Agile',
    ],
  },
  {
    id: 'graduation',
    kind: 'milestone',
    role: 'Bachelor of Engineering — Computer Science',
    company: 'IFET College of Engineering, Villupuram',
    period: 'Graduated 2023',
    location: 'Tamil Nadu, India',
    summary: 'Completed undergraduate engineering studies with a GPA of 7.38.',
    responsibilities: [],
    technologies: [],
  },
];
