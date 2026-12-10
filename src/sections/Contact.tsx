import { ArrowUpRight, Mail, MapPin, PhoneCall } from 'lucide-react';
import { personal } from '../data/personal';
import { SectionHeading } from '../components/common/SectionHeading';
import { Reveal } from '../components/animations/Reveal';
import { SpotlightCard } from '../components/common/SpotlightCard';
import { CopyButton } from '../components/common/CopyButton';
import { ResumeButton } from '../components/common/ResumeButton';
import { LinkedInIcon } from '../components/common/BrandIcons';
import { ContactForm } from '../components/forms/ContactForm';
import type { ComponentType } from 'react';

interface ContactRow {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  copy?: boolean;
}

const contactRows: ContactRow[] = [
  { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}`, copy: true },
  { icon: PhoneCall, label: 'Phone', value: personal.phone, href: personal.phoneHref },
  { icon: MapPin, label: 'Location', value: personal.location },
  {
    icon: LinkedInIcon,
    label: 'LinkedIn',
    value: 'linkedin.com/in/hariharan-v-79677a1b1',
    href: personal.linkedin,
    external: true,
  },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative py-24 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-24 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="container-hv">
        <SectionHeading
          id="contact-heading"
          label="08 / GET IN TOUCH"
          title="Let's Build Something Amazing Together."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-10">
          {/* Left: introduction + contact details */}
          <div>
            <Reveal>
              <p className="text-[15px] leading-relaxed text-muted sm:text-base">
                Interested in discussing frontend development, enterprise applications, AI-powered
                solutions or professional collaborations? Let&apos;s connect and create meaningful
                digital experiences.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-8 divide-y divide-line/70 overflow-hidden rounded-2xl border border-line bg-surface/50">
                {contactRows.map(({ icon: Icon, label, value, href, external, copy }) => (
                  <div key={label} className="flex items-center gap-3.5 px-4 py-3.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-accent2">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                        {label}
                      </dt>
                      <dd className="mt-0.5 truncate text-sm text-foreground/90">
                        {href ? (
                          <a
                            href={href}
                            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            className="transition-colors duration-200 hover:text-accent2"
                          >
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                    {copy && <CopyButton text={value} />}
                    {external && (
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-subtle" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-6">
                <ResumeButton size="md" />
              </div>
            </Reveal>
          </div>

          {/* Right: contact form */}
          <Reveal delay={0.12}>
            <SpotlightCard className="rounded-2xl border border-line bg-surface/50 p-5 sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                    Send a message
                  </h3>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                    Professional enquiries
                  </p>
                </div>
                <span aria-hidden="true" className="h-px w-12 bg-gradient-to-r from-accent to-accent2" />
              </div>
              <ContactForm />
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
