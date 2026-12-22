import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Send } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const { ref, visible } = useReveal<HTMLElement>();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    topic: 'Growth Marketing Strategy',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'not-configured' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      next.message = 'Please share a brief note (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const endpoint = siteConfig.integrations.contactFormEndpoint.trim();
    if (!endpoint) {
      setStatus('not-configured');
      setStatusMessage(
        'Form delivery is not connected to a live endpoint yet. Add your Formspree, Web3Forms, or backend endpoint to contactFormEndpoint in src/config/siteConfig.ts. Your message has been validated and is ready to copy below.'
      );
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setStatus('sent');
      setStatusMessage('Thank you. Your inquiry has been submitted successfully.');
      setForm({
        name: '',
        email: '',
        topic: 'Growth Marketing Strategy',
        message: '',
      });
    } catch {
      setStatus('error');
      setStatusMessage(
        'Unable to submit the form right now. Please verify the configured endpoint or try reaching out directly.'
      );
    }
  };

  const handleCopyInquiry = async () => {
    const formatted = `Name: ${form.name}\nEmail: ${form.email}\nTopic: ${form.topic}\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const emailConfigured = Boolean(siteConfig.contact.email.trim());

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
      className="bg-[#080808] py-24 text-[#F4F3EF] md:py-32"
    >
      <div className="mx-auto max-w-[1800px] px-6 md:px-10 lg:px-12">
        <div
          className={`grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 2xl:gap-20 reveal-up ${
            visible ? 'is-visible' : ''
          }`}
        >
          {/* Left Headline & Direct Channels */}
          <div className="lg:col-span-5 2xl:col-span-6">
            <p className="font-mono text-xs text-[#8B1E2D]">10. Contact</p>
            <h2
              id="contact-heading"
              className="mt-4 font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-semibold leading-[1.04] tracking-[-0.03em]"
            >
              Let&apos;s Make Growth Happen.
            </h2>
            <p className="mt-6 text-base leading-[1.75] text-[#A3A39D]">
              Have a business challenge, marketing idea or collaboration opportunity?
              Let&apos;s connect and explore how thoughtful marketing strategies can help
              move things forward.
            </p>

            {/* Direct Contact Channels */}
            <div className="mt-10 divide-y divide-[#262624] border-y border-[#262624]">
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#8B1E2D]" aria-hidden="true" />
                  <span className="text-sm text-[#A3A39D]">Email</span>
                </div>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm font-medium text-[#F4F3EF] hover:text-[#8B1E2D]"
                >
                  {siteConfig.contact.email}
                </a>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-4 w-4 text-[#8B1E2D]" aria-hidden="true" />
                  <span className="text-sm text-[#A3A39D]">WhatsApp</span>
                </div>
                <a
                  href="https://wa.me/923091947695"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#F4F3EF] hover:text-[#8B1E2D]"
                >
                  {siteConfig.contact.whatsappDisplay || siteConfig.contact.whatsappNumber}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Social & Freelance Platforms */}
            <div className="mt-10">
              <p className="font-mono text-xs text-[#A3A39D]">Profiles &amp; Platforms</p>
              <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                {siteConfig.socials.map((social) => {
                  const hasUrl = Boolean(social.url.trim());
                  return hasUrl ? (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group border-b border-[#262624] pb-3 transition-colors hover:border-[#8B1E2D]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-base font-medium text-[#F4F3EF] group-hover:text-[#8B1E2D]">
                          {social.label}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#A3A39D] group-hover:text-[#8B1E2D]" />
                      </div>
                      <p className="mt-1 text-xs text-[#A3A39D]">{social.role}</p>
                    </a>
                  ) : (
                    <div key={social.id} className="border-b border-[#262624] pb-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-base font-medium text-[#F4F3EF]">
                          {social.label}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#A3A39D]">{social.role}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 2xl:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm border border-[#262624] bg-[#121212] p-7 md:p-10"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#F4F3EF]">
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-sm border border-[#262624] bg-[#080808] px-4 py-3 text-sm text-[#F4F3EF] placeholder:text-[#6E6E68] transition-colors focus:border-[#8B1E2D] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#F87171]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#F4F3EF]">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-sm border border-[#262624] bg-[#080808] px-4 py-3 text-sm text-[#F4F3EF] placeholder:text-[#6E6E68] transition-colors focus:border-[#8B1E2D] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#F87171]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="contact-topic" className="block text-xs font-medium text-[#F4F3EF]">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="mt-2 w-full rounded-sm border border-[#262624] bg-[#080808] px-4 py-3 text-sm text-[#F4F3EF] transition-colors focus:border-[#8B1E2D] focus:outline-none"
                >
                  <option>Growth Marketing Strategy</option>
                  <option>Google Ads Campaign Planning</option>
                  <option>Meta Ads &amp; Paid Social</option>
                  <option>SEO &amp; Content Visibility</option>
                  <option>Analytics &amp; Conversion Optimization</option>
                  <option>AI Marketing Automation</option>
                  <option>Full-time or Freelance Opportunity</option>
                </select>
              </div>

              <div className="mt-6">
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#F4F3EF]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Share context about your project, role, or goal..."
                  className="mt-2 w-full resize-y rounded-sm border border-[#262624] bg-[#080808] px-4 py-3 text-sm leading-relaxed text-[#F4F3EF] placeholder:text-[#6E6E68] transition-colors focus:border-[#8B1E2D] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#F87171]" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#8B1E2D] px-7 py-3 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#A63846] disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" />
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>

                {siteConfig.integrations.contactFormEndpoint && (
                  <span className="text-xs text-[#A3A39D]">Connected to live endpoint</span>
                )}
              </div>

              {status !== 'idle' && statusMessage && (
                <div
                  role="status"
                  className={`mt-6 rounded-sm border p-4 text-sm leading-relaxed ${
                    status === 'sent'
                      ? 'border-[#8B1E2D]/40 bg-[#8B1E2D]/10 text-[#F4F3EF]'
                      : status === 'error'
                        ? 'border-[#F87171]/40 bg-[#F87171]/10 text-[#F4F3EF]'
                        : 'border-[#262624] bg-[#080808] text-[#A3A39D]'
                  }`}
                >
                  <p>{statusMessage}</p>
                  {status === 'not-configured' && (
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyInquiry}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#262624] px-3.5 py-2 text-xs font-medium text-[#F4F3EF] transition-colors hover:border-[#8B1E2D] hover:text-[#8B1E2D]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#8B1E2D]" />
                            Copied message
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy formatted inquiry
                          </>
                        )}
                      </button>
                      {emailConfigured && (
                        <a
                          href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                            form.topic
                          )}&body=${encodeURIComponent(form.message)}`}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B1E2D] underline underline-offset-4"
                        >
                          Open email draft
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
