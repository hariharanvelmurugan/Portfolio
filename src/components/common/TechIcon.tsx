import {
  Binary,
  Blocks,
  Box,
  Bug,
  CheckCircle2,
  Database,
  FormInput,
  Gauge,
  GitBranch,
  Layers,
  Leaf,
  MonitorSmartphone,
  Puzzle,
  Radar,
  RefreshCw,
  Regex,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
  Webhook,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { GitHubIcon, GitLabIcon } from './BrandIcons';

interface TechIconProps {
  name: string;
  className?: string;
}

function normalize(name: string): string {
  return name
    .toLowerCase()
    .replace(/\.js/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const letter = (bg: string, text: string, color = '#ffffff', fontSize = 10) => (
  <>
    <rect x="1.5" y="1.5" width="21" height="21" rx="5.5" fill={bg} />
    <text
      x="12"
      y={16.6}
      textAnchor="middle"
      fontSize={fontSize}
      fontWeight={700}
      fontFamily="Inter, sans-serif"
      fill={color}
      letterSpacing="-0.5"
    >
      {text}
    </text>
  </>
);

/** Small, recognizable technology marks for badges and chips. */
export function TechIcon({ name, className }: TechIconProps) {
  const cls = cn('h-4 w-4 shrink-0', className);
  const key = normalize(name);

  switch (key) {
    case 'react':
      return (
        <svg viewBox="-11.5 -11.5 23 23" className={cn(cls, 'text-[#61DAFB]')} aria-hidden="true">
          <circle r="1.9" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="1" fill="none">
            <ellipse rx="9.6" ry="3.9" />
            <ellipse rx="9.6" ry="3.9" transform="rotate(60)" />
            <ellipse rx="9.6" ry="3.9" transform="rotate(120)" />
          </g>
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          {letter('#3178C6', 'TS')}
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          {letter('#F7DF1E', 'JS', '#111111')}
        </svg>
      );
    case 'next':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <path d="M8.6 16V8.4l7 9" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M15.4 8.4V16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          {letter('#E34F26', '5', '#ffffff', 11)}
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          {letter('#1572B6', '3', '#ffffff', 11)}
        </svg>
      );
    case 'material ui':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          {letter('#007FFF', 'M', '#ffffff', 12)}
        </svg>
      );
    case 'redux':
    case 'redux toolkit':
    case 'rtk query':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#764ABC" />
          <g stroke="#ffffff" strokeWidth="1.5" fill="none" strokeLinecap="round">
            <path d="M8 9.5 12 6l4 3.5" />
            <path d="M6.6 12.6 8 17l4.4-1.4" />
            <path d="M17.4 12.6 16 17l-4.4-1.4" />
          </g>
        </svg>
      );
    case 'vite':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path d="M13.6 2 4 14h6.2L9 22l9.8-12h-6.1l.9-8Z" fill="#646CFF" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          {letter('#3776AB', 'Py', '#FFD43B', 9.5)}
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect x="1.5" y="1.5" width="21" height="21" rx="5.5" fill="#009688" />
          <path d="M13.2 4.8 6.8 13h4.6l-.6 6.2L17.2 11h-4.6l.6-6.2Z" fill="#ffffff" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            d="M12 2.5c2.4 3.2 4.2 6.4 4.2 9.8 0 3.6-1.8 6.4-4.2 8.7-2.4-2.3-4.2-5.1-4.2-8.7 0-3.4 1.8-6.6 4.2-9.8Z"
            fill="#47A248"
          />
          <path d="M12 6v14" stroke="#2f6b2f" strokeWidth="1" strokeLinecap="round" />
        </svg>
      );
    case 'git':
      return <GitBranch className={cn(cls, 'text-[#F05032]')} aria-hidden="true" />;
    case 'github':
      return <GitHubIcon className={cls} />;
    case 'gitlab':
      return <GitLabIcon className={cn(cls, 'text-[#FC6D26]')} />;
    case 'axios':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          {letter('#5A29E4', 'A', '#ffffff', 12)}
        </svg>
      );
    case 'stripe payment gateway':
    case 'stripe':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          {letter('#635BFF', 'S', '#ffffff', 12)}
        </svg>
      );
    case 'formik':
      return <FormInput className={cls} aria-hidden="true" />;
    case 'yup':
      return <CheckCircle2 className={cn(cls, 'text-[#82C91E]')} aria-hidden="true" />;
    case 'rest apis':
      return <Webhook className={cls} aria-hidden="true" />;
    case 'backend for frontend (bff)':
    case 'backend for frontend':
      return <Layers className={cls} aria-hidden="true" />;
    case 'agile':
    case 'agile methodology':
      return <RefreshCw className={cls} aria-hidden="true" />;
    case 'responsive web design':
      return <MonitorSmartphone className={cls} aria-hidden="true" />;
    case 'testing and debugging':
      return <Bug className={cls} aria-hidden="true" />;
    case 'problem-solving':
      return <Puzzle className={cls} aria-hidden="true" />;
    case 'performance optimization':
      return <Gauge className={cls} aria-hidden="true" />;
    case 'component architecture':
      return <Blocks className={cls} aria-hidden="true" />;
    case 'role-based access control':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'cross-functional collaboration':
      return <Users className={cls} aria-hidden="true" />;
    case 'large language models':
      return <Sparkles className={cn(cls, 'text-accent3')} aria-hidden="true" />;
    case 'osv vulnerability intelligence':
      return <ShieldAlert className={cn(cls, 'text-amber-500')} aria-hidden="true" />;
    case 'security scanning':
      return <Radar className={cls} aria-hidden="true" />;
    case 'python ast':
      return <Binary className={cls} aria-hidden="true" />;
    case 'regular expressions':
      return <Regex className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'springs':
      return <Leaf className={cls} aria-hidden="true" />;
    default:
      return <Box className={cls} aria-hidden="true" />;
  }
}
