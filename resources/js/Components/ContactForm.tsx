import * as React from 'react';
import { CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react';
import { cn, useRoutes } from '@/lib/utils';

declare global {
  interface Window {
    __axTurnstileToken?: string;
  }
}

function getXsrfCookie(): string {
  const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : '';
}

export function ContactForm({ demo = false }: { demo?: boolean }) {
  const { routeUrl } = useRoutes();
  const [submitting, setSubmitting] = React.useState(false);
  const [status, setStatus] = React.useState<{ type: 'success' | 'error'; text: string; name?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitting(true);
    setStatus(null);

    const data = new FormData(form);
    const headers: Record<string, string> = {
      Accept: 'application/json',
    };
    const xsrf = getXsrfCookie();
    if (xsrf) {
      headers['X-XSRF-TOKEN'] = xsrf;
    }
    if (window.__axTurnstileToken) {
      headers['X-CF-Turnstile-Response'] = window.__axTurnstileToken;
    }

    try {
      const res = await fetch(routeUrl('/contact'), {
        method: 'POST',
        body: data,
        headers,
      });

      const json = await res.json();

      if (res.ok && json && json.status === 'success') {
        setStatus({
          type: 'success',
          name: json.name,
          text: json.message || 'Your message has been sent successfully.',
        });
        form.reset();
      } else {
        setStatus({
          type: 'error',
          text: json?.message || 'Could not send message. Please check your entries and try again.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Unable to reach mail server right now. Please contact us directly on WhatsApp at 0772 651 444 or email axtechnologiesug@gmail.com.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form id="contact-form" onSubmit={handleSubmit} className="space-y-4">
      <input type="text" name="ax_website_hp_trap" tabIndex={-1} autoComplete="off" className="hidden" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wide text-slate-300 mb-1.5">
            Your Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            placeholder="e.g. Alex Mugisha"
            className="w-full rounded-xl border border-white/15 bg-[#080F22]/85 px-3.5 py-2.5 text-base text-white placeholder:text-slate-500 focus:border-sky-400 focus:bg-[#0B142C] focus:outline-none focus:ring-2 focus:ring-sky-400/25 transition-colors"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wide text-slate-300 mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder="e.g. alex@example.com"
            className="w-full rounded-xl border border-white/15 bg-[#080F22]/85 px-3.5 py-2.5 text-base text-white placeholder:text-slate-500 focus:border-sky-400 focus:bg-[#0B142C] focus:outline-none focus:ring-2 focus:ring-sky-400/25 transition-colors"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wide text-slate-300 mb-1.5">
            Phone / WhatsApp Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="e.g. 0772 000 000"
            className="w-full rounded-xl border border-white/15 bg-[#080F22]/85 px-3.5 py-2.5 text-base text-white placeholder:text-slate-500 focus:border-sky-400 focus:bg-[#0B142C] focus:outline-none focus:ring-2 focus:ring-sky-400/25 transition-colors"
          />
        </div>

        <div>
          <label htmlFor="service" className="block text-xs font-bold uppercase tracking-wide text-slate-300 mb-1.5">
            Select Inquiry Type
          </label>
          <select
            id="service"
            defaultValue={demo ? 'SmartSchool.ug Onboarding' : undefined}
            name="service"
            className="w-full rounded-xl border border-white/15 bg-[#080F22] px-3.5 py-2.5 text-base text-white focus:border-sky-400 focus:bg-[#0B142C] focus:outline-none focus:ring-2 focus:ring-sky-400/25 transition-colors"
          >
            <option value="I Have An Idea - Put It Into Play" className="bg-[#080F22] text-white">I Have An Idea &bull; Put It Into Play</option>
            <option value="Strategic Partnership Proposal" className="bg-[#080F22] text-white">Strategic Partnership Proposal</option>
            <option value="SmartSchool.ug Onboarding" className="bg-[#080F22] text-white">SmartSchool.ug (School ERP)</option>
            <option value="Custom Web App Development" className="bg-[#080F22] text-white">Custom Web Application Development</option>
            <option value="General Inquiry" className="bg-[#080F22] text-white">General Inquiry</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wide text-slate-300 mb-1.5">
          Message *
        </label>
        <textarea
          id="message"
          defaultValue={demo ? 'I would like to request a SmartSchool.ug demonstration for my school. ' : undefined}
          name="message"
          rows={5}
          required
          placeholder="Tell us about your school, institution, or custom project requirements..."
          className="w-full rounded-xl border border-white/15 bg-[#080F22]/85 px-3.5 py-2.5 text-base text-white placeholder:text-slate-500 focus:border-sky-400 focus:bg-[#0B142C] focus:outline-none focus:ring-2 focus:ring-sky-400/25 transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="ax-btn-sheen inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#2563EB] to-[#1D4ED8] py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_rgba(37,99,235,0.4)] transition-all hover:scale-[1.01] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending Message...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Send Message
          </>
        )}
      </button>

      {status && (
        <div
          id="form-alert"
          className={cn(
            'flex items-start gap-2.5 rounded-xl border p-4 text-sm',
            status.type === 'success'
              ? 'border-blue-400/35 bg-blue-500/15 text-blue-100'
              : 'border-orange-400/40 bg-orange-500/15 text-orange-200'
          )}
        >
          {status.type === 'success' ? (
            <CheckCircle2 className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 text-[#F97316] shrink-0 mt-0.5" />
          )}
          <div>
            {status.type === 'success' ? (
              <>
                <strong>Thank you{status.name ? `, ${status.name}` : ''}!</strong> {status.text}
              </>
            ) : (
              <>
                <strong>Error:</strong> {status.text}
              </>
            )}
          </div>
        </div>
      )}
    </form>
  );
}
