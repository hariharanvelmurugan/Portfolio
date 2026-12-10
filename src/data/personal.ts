export const personal = {
  name: 'Hariharan V',
  firstName: 'Hariharan',
  role: 'Frontend Developer',
  experienceYears: 2,
  company: 'HEPL',
  location: 'Cuddalore, Tamil Nadu, India',
  email: 'harihari3268@gmail.com',
  phone: '+91 7092562295',
  phoneHref: 'tel:+917092562295',
  linkedin: 'https://www.linkedin.com/in/hariharan-v-79677a1b1',
  education: 'Bachelor of Engineering in Computer Science',
  college: 'IFET College of Engineering, Villupuram',
  graduationYear: '2023',
  gpa: '7.38',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://your-domain.com',
  resumePath: '/resume/Hariharan_V_Resume.pdf',
  hero: {
    label: 'FRONTEND ENGINEER • REACT SPECIALIST',
    greeting: "Hi, I'm",
    tagline: 'Building scalable, intelligent and seamless digital experiences.',
    description:
      'Frontend Developer with 2 years of experience building scalable, responsive and high-performance enterprise web applications using React.js, TypeScript and modern JavaScript technologies. Passionate about creating intuitive user experiences, clean architecture and AI-powered digital solutions.',
    roles: [
      'Frontend Developer',
      'React.js Developer',
      'TypeScript Developer',
      'AI Application Developer',
      'UI Engineering Enthusiast',
    ],
  },
  about: {
    label: '01 / ABOUT ME',
    heading: 'Turning Complex Requirements into Seamless Digital Experiences.',
    paragraphs: [
      'I am a Frontend Developer with 2 years of experience in building scalable, responsive and high-performance web applications using React.js and modern JavaScript technologies.',
      'I specialize in developing reusable UI components, integrating REST APIs, implementing role-based access control and optimizing application performance.',
      'I am proficient in React, TypeScript, Redux Toolkit, RTK Query, Material UI and Next.js. I am passionate about creating intuitive user experiences, writing clean and maintainable code and collaborating with cross-functional teams in Agile environments.',
      'My project experience includes enterprise HRMS platforms, project management systems, ticket management applications, tourism and booking platforms, and AI-powered cybersecurity solutions.',
    ],
  },
} as const;

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

export type NavSectionId = (typeof navLinks)[number]['id'];
