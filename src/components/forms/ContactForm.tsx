import { useState, type ReactNode } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Info, Loader2, MailCheck, Send } from 'lucide-react';
import { personal } from '../../data/personal';
import { cn } from '../../utils/cn';

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(80, 'Please keep your name under 80 characters.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .pipe(z.email('Enter a valid email address.')),
  subject: z
    .string()
    .trim()
    .min(3, 'Please add a subject of at least 3 characters.')
    .max(120, 'Please keep the subject under 120 characters.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please write at least 10 characters so I can respond meaningfully.')
    .max(1500, 'Please keep the message under 1500 characters.'),
});

type ContactValues = z.infer<typeof contactSchema>;

const MESSAGE_LIMIT = 1500;

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  meta?: ReactNode;
  className?: string;
  children: ReactNode;
}

function Field({ id, label, error, meta, className, children }: FieldProps) {
  return (
    <div className={cn('min-w-0', className)}>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label
          htmlFor={id}
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle"
        >
          {label}
        </label>
        {meta}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs leading-relaxed text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClasses(invalid: boolean) {
  return cn(
    'w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm transition-colors duration-200 placeholder:text-subtle/80',
    invalid
      ? 'border-red-500/60 focus:border-red-500'
      : 'border-line hover:border-line focus:border-accent',
  );
}

/**
 * Contact form backed by react-hook-form + zod. No backend is configured, so
 * submission composes a pre-filled email in the visitor's mail app — the UI
 * never claims the message was sent when it was not.
 */
export function ContactForm() {
  const [mailReady, setMailReady] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', subject: '', message: '' },
  });

  const messageValue = useWatch({ control, name: 'message' });
  const messageLength = messageValue?.length ?? 0;

  const onSubmit = async (values: ContactValues) => {
    setMailReady(false);
    const subject = encodeURIComponent(`Portfolio enquiry — ${values.subject}`);
    const body = encodeURIComponent(`Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`);
    // Brief delay so the loading state is perceivable before the mail client opens.
    await new Promise((resolve) => window.setTimeout(resolve, 450));
    window.location.assign(`mailto:${personal.email}?subject=${subject}&body=${body}`);
    setMailReady(true);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="contact-name" label="Full Name" error={errors.name?.message}>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={inputClasses(Boolean(errors.name))}
            {...register('name')}
          />
        </Field>
        <Field id="contact-email" label="Email Address" error={errors.email?.message}>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={inputClasses(Boolean(errors.email))}
            {...register('email')}
          />
        </Field>
      </div>

      <Field id="contact-subject" label="Subject" error={errors.subject?.message}>
        <input
          id="contact-subject"
          type="text"
          placeholder="What would you like to discuss?"
          aria-invalid={errors.subject ? true : undefined}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          className={inputClasses(Boolean(errors.subject))}
          {...register('subject')}
        />
      </Field>

      <Field
        id="contact-message"
        label="Message"
        error={errors.message?.message}
        meta={
          <span
            className={cn(
              'font-mono text-[10px]',
              messageLength > MESSAGE_LIMIT ? 'text-red-500' : 'text-subtle',
            )}
          >
            {messageLength}/{MESSAGE_LIMIT}
          </span>
        }
      >
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell me about the role, project or idea you have in mind…"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={cn(inputClasses(Boolean(errors.message)), 'resize-y')}
          {...register('message')}
        />
      </Field>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-transparent bg-accent px-5 text-sm font-medium text-white shadow-[0_10px_36px_-14px_var(--accent)] transition-colors duration-300 hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Preparing your email…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send Message
          </>
        )}
      </button>

      <p className="flex items-start gap-1.5 font-mono text-[10px] leading-relaxed text-subtle">
        <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
        This form opens a pre-filled message in your default email app. Nothing is stored or sent by this site.
      </p>

      {mailReady && (
        <div
          role="status"
          className="rounded-lg border border-accent2/40 bg-accent2/10 p-4 text-[13px] leading-relaxed text-foreground"
        >
          <p className="flex items-center gap-2 font-medium">
            <MailCheck className="h-4 w-4 shrink-0 text-accent2" aria-hidden="true" />
            Your email app should now open with the message pre-filled.
          </p>
          <p className="mt-1.5 text-muted">
            If nothing happened, send the note directly to{' '}
            <a
              href={`mailto:${personal.email}`}
              className="font-medium text-accent2 underline-offset-2 hover:underline"
            >
              {personal.email}
            </a>
            .
          </p>
        </div>
      )}
    </form>
  );
}
