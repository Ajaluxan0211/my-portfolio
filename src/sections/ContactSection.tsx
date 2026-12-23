import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { Reveal } from '@/components/motion/Reveal';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const { contact, profile } = PORTFOLIO_DATA;
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setForm(INITIAL_FORM);
    window.setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section id="contact" className="py-20 pb-28 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={contact.eyebrow}
          title={contact.title}
          subtitle={contact.subtitle}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left column: Direct contact channels */}
          <Reveal className="space-y-5 lg:col-span-5">
            <SpotlightCard>
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <Clock className="h-3.5 w-3.5" />
                <span>{contact.responseTime}</span>
              </div>

              <h3 className="mt-3 text-xl font-bold text-zinc-900 dark:text-zinc-50">
                Direct Email
              </h3>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                Prefer a quick note or calendar invite? Copy my address or reach
                out directly.
              </p>

              <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/90 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/70">
                <span className="truncate font-mono text-xs font-medium text-zinc-800 sm:text-sm dark:text-zinc-200">
                  {profile.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 space-y-2.5">
                {profile.socials.map((social) => {
                  const Icon =
                    social.icon === 'github'
                      ? GitHubIcon
                      : social.icon === 'linkedin'
                        ? LinkedInIcon
                        : Mail;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={
                        social.href.startsWith('http') ? '_blank' : undefined
                      }
                      rel={
                        social.href.startsWith('http')
                          ? 'noreferrer'
                          : undefined
                      }
                      className="flex items-center justify-between gap-4 rounded-xl border border-zinc-200/80 bg-white/70 px-4 py-3 text-sm transition hover:border-indigo-500/40 hover:bg-white dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:hover:border-indigo-400/40 dark:hover:bg-zinc-900"
                    >
                      <span className="flex shrink-0 items-center gap-3 font-medium text-zinc-800 dark:text-zinc-200">
                        <Icon className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                        {social.label}
                      </span>
                      <span className="truncate text-right font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {social.handle}
                      </span>
                    </a>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/70 pt-4 text-xs text-zinc-500 dark:border-zinc-800/70 dark:text-zinc-400">
                <a
                  href={`tel:${profile.phone}`}
                  className="inline-flex items-center gap-1.5 font-mono transition hover:text-zinc-900 dark:hover:text-zinc-200"
                >
                  <Phone className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
                  {profile.phone}
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
                  {profile.location}
                </span>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right column: Interactive Message Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <SpotlightCard>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Alex Rivera"
                      className="h-11 w-full rounded-xl border border-zinc-200 bg-white px-3.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="alex@company.com"
                      className="h-11 w-full rounded-xl border border-zinc-200 bg-white px-3.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="Software Engineer Opportunity / Project Collaboration"
                    className="h-11 w-full rounded-xl border border-zinc-200 bg-white px-3.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Tell me about the role, project scope, or timeline..."
                    className="w-full resize-none rounded-xl border border-zinc-200 bg-white p-3.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  {submitted ? (
                    <motion.p
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400"
                    >
                      <Sparkles className="h-4 w-4" />
                      Message received! Thank you for reaching out.
                    </motion.p>
                  ) : (
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      Also reachable via{' '}
                      <a
                        href={`mailto:${profile.email}`}
                        className="underline decoration-zinc-400 underline-offset-4 hover:text-zinc-900 dark:hover:text-zinc-200"
                      >
                        email client
                      </a>
                      .
                    </span>
                  )}

                  <Button type="submit" variant="primary" size="md">
                    Send Message
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
