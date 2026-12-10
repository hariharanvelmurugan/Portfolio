import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BrainCircuit,
  Building2,
  Code2,
  Radar,
  Rocket,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { hackathon } from '../data/highlights';
import { SectionHeading } from '../components/common/SectionHeading';
import { Reveal } from '../components/animations/Reveal';

const highlightIcons = [BrainCircuit, ShieldCheck, Building2, Users, Rocket, Code2];

const satellites = [
  { icon: BrainCircuit, label: 'LLM analysis', position: 'left-[0%] top-[10%]', delay: '0s' },
  { icon: Radar, label: 'Security scan', position: 'right-[0%] top-[24%]', delay: '1.4s' },
  { icon: ShieldAlert, label: 'OSV intel', position: 'bottom-[24%] left-[2%]', delay: '2.6s' },
  { icon: Code2, label: 'React frontend', position: 'bottom-[8%] right-[4%]', delay: '0.8s' },
];

export function Hackathon() {
  return (
    <section id="hackathon" className="relative py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <div className="container-hv">
        <SectionHeading
          label={hackathon.label}
          title={hackathon.heading}
          description="A collaborative innovation sprint that pushed my frontend work into the territory of AI-powered security tooling."
        />

        <Reveal delay={0.1} className="mt-12">
          <div className="relative overflow-hidden rounded-3xl border border-[#155e75]/60 bg-[#071019]">
            {/* Decorative background */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.14]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(34,211,238,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.35) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-teal-500/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl"
            />

            <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-8">
              {/* Copy */}
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-teal-300">
                  <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-300 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal-300" />
                  </span>
                  {hackathon.event}
                </span>

                <dl className="mt-7 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-3">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">Event</dt>
                    <dd className="mt-1.5 text-sm font-medium text-slate-100">{hackathon.event}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">Project</dt>
                    <dd className="mt-1.5 text-sm font-medium text-teal-300">{hackathon.project}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">Team</dt>
                    <dd className="mt-1.5 text-sm font-medium text-slate-100">{hackathon.team}</dd>
                  </div>
                </dl>

                <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-slate-300">{hackathon.description}</p>

                <ul className="mt-6 grid max-w-xl gap-2.5 sm:grid-cols-2">
                  {hackathon.highlights.map((item, index) => {
                    const Icon = highlightIcons[index] ?? ShieldCheck;
                    return (
                      <li key={item} className="flex items-center gap-2.5 text-[13px] text-slate-300">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-teal-400/20 bg-teal-400/10 text-teal-300">
                          <Icon className="h-3 w-3" aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/projects/${hackathon.projectSlug}`}
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-teal-400 px-5 text-sm font-medium text-[#04211f] transition-colors duration-300 hover:bg-teal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
                  >
                    Explore the SecurePulse AI Case Study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <p className="font-mono text-[10px] leading-relaxed text-slate-500">
                    Collaborative team submission — no awards or rankings claimed.
                  </p>
                </div>
              </div>

              {/* Cybersecurity visual */}
              <div className="relative mx-auto w-full max-w-[420px]">
                <div className="relative flex aspect-square items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.16),transparent_62%)]"
                  />
                  <div aria-hidden="true" className="absolute inset-[10%] rounded-full border border-teal-400/15" />
                  <div aria-hidden="true" className="absolute inset-[23%] rounded-full border border-teal-400/20" />
                  <div aria-hidden="true" className="absolute inset-[36%] rounded-full border border-dashed border-teal-400/25" />

                  {/* Radar sweep */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-[6%] animate-orbit rounded-full opacity-70"
                    style={{
                      background: 'conic-gradient(from 0deg, rgba(45,212,191,0.3), transparent 28%)',
                      maskImage: 'radial-gradient(circle, black 62%, transparent 63%)',
                      WebkitMaskImage: 'radial-gradient(circle, black 62%, transparent 63%)',
                    }}
                  />

                  {/* Orbit dots */}
                  <div aria-hidden="true" className="absolute inset-[16%] animate-orbit">
                    <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-teal-300 shadow-[0_0_12px_rgba(45,212,191,0.9)]" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-[30%] animate-orbit"
                    style={{ animationDirection: 'reverse', animationDuration: '34s' }}
                  >
                    <span className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-indigo-300 shadow-[0_0_10px_rgba(165,180,252,0.9)]" />
                  </div>

                  {/* Center shield */}
                  <div className="relative grid h-24 w-24 place-items-center rounded-3xl border border-teal-400/40 bg-[#0a1c22] shadow-[0_0_70px_-14px_rgba(45,212,191,0.55)]">
                    <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-3xl border border-teal-400/30" />
                    <ShieldCheck className="h-10 w-10 text-teal-300" aria-hidden="true" />
                  </div>
                  <span className="absolute bottom-[24%] font-mono text-[10px] tracking-[0.34em] text-teal-200/70">
                    T017
                  </span>

                  {/* Floating satellites */}
                  {satellites.map(({ icon: Icon, label, position, delay }) => (
                    <span
                      key={label}
                      className={`absolute ${position} flex animate-float-soft items-center gap-1.5 rounded-full border border-white/10 bg-[#0a1a20]/90 px-2.5 py-1.5 font-mono text-[10px] text-slate-300 backdrop-blur`}
                      style={{ animationDelay: delay }}
                    >
                      <Icon className="h-3 w-3 text-teal-300" aria-hidden="true" />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
