import React, { useState } from 'react';
import { ArrowLeft, Instagram, Mail, Copy, Check, ExternalLink } from 'lucide-react';
import { PatrolReadyCompanyEmblem } from './BrandingLogos';

export type PublicPageRoute = 'home' | 'privacy' | 'terms' | 'contact';

interface PublicLegalPageProps {
  page: Exclude<PublicPageRoute, 'home'>;
  onNavigate: (route: PublicPageRoute) => void;
  onStartTrial: () => void;
  onSignIn: () => void;
}

const INSTAGRAM_URL = 'https://www.instagram.com/ajrisner';
const CONTACT_EMAIL = 'risnerathletics@gmail.com';

export const PublicLegalPage: React.FC<PublicLegalPageProps> = ({
  page,
  onNavigate,
  onStartTrial,
  onSignIn,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      // Fallback if clipboard API is unavailable
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#080e18] text-slate-100 flex flex-col justify-between font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#080e18]/95 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity min-w-0"
          >
            <PatrolReadyCompanyEmblem size="sm" />
            <span className="font-athletic font-black text-base sm:text-lg tracking-wider uppercase truncate">
              Patrol Ready Performance
            </span>
          </a>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onSignIn}
              className="text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={onStartTrial}
              className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              Start free trial
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Patrol Ready Performance</span>
        </a>

        {page === 'privacy' && (
          <article className="space-y-8">
            <div className="space-y-3 border-b border-slate-800 pb-6">
              <h1 className="font-athletic font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
                Privacy Policy
              </h1>
              <p className="text-sm text-slate-400">
                Placeholder document — Patrol Ready Performance. Final privacy policy language is pending publication.
              </p>
            </div>

            <div className="space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed">
              <section className="space-y-2">
                <h2 className="font-athletic font-bold text-xl uppercase tracking-wide text-white">
                  1. Information Collected
                </h2>
                <p>
                  Patrol Ready Performance collects only the account and training information you provide when creating an account and logging workouts, readiness entries, or ruck sessions.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-athletic font-bold text-xl uppercase tracking-wide text-white">
                  2. How Information Is Used
                </h2>
                <p>
                  Your training data is used strictly to deliver your workout prescriptions, progressive-overload calculations, readiness scores, and account synchronization across sessions. Payment processing for paid subscriptions is handled externally through Square.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-athletic font-bold text-xl uppercase tracking-wide text-white">
                  3. Data Requests &amp; Questions
                </h2>
                <p>
                  For privacy inquiries or account data deletion requests while the full legal policy is being finalized, contact{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-400 hover:text-blue-300 underline">
                    {CONTACT_EMAIL}
                  </a>{' '}
                  or reach out on Instagram at{' '}
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline"
                  >
                    @ajrisner
                  </a>
                  .
                </p>
              </section>
            </div>
          </article>
        )}

        {page === 'terms' && (
          <article className="space-y-8">
            <div className="space-y-3 border-b border-slate-800 pb-6">
              <h1 className="font-athletic font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
                Terms of Service
              </h1>
              <p className="text-sm text-slate-400">
                Placeholder document — Patrol Ready Performance. Final legal terms are pending publication.
              </p>
            </div>

            <div className="space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed">
              <section className="space-y-2">
                <h2 className="font-athletic font-bold text-xl uppercase tracking-wide text-white">
                  1. Training &amp; Medical Disclaimer
                </h2>
                <p>
                  Patrol Ready Performance provides tactical strength and conditioning programming support, not medical advice. Consult your physician or physical therapist regarding injuries, medical conditions, or return-to-duty clearance.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-athletic font-bold text-xl uppercase tracking-wide text-white">
                  2. Free Trial &amp; Monthly Subscriptions
                </h2>
                <p>
                  New accounts include a 14-day free trial with $0 due today and no card required. When the trial ends, you may choose Standard ($15/month) or Pro ($30/month, all features), both billed monthly through Square. If you do not subscribe, access ends with no automatic charge. Active subscribers may cancel anytime through their Square subscription link.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-athletic font-bold text-xl uppercase tracking-wide text-white">
                  3. Contact
                </h2>
                <p>
                  Questions regarding these terms can be directed to{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-400 hover:text-blue-300 underline">
                    {CONTACT_EMAIL}
                  </a>{' '}
                  or on Instagram at{' '}
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline"
                  >
                    @ajrisner
                  </a>
                  .
                </p>
              </section>
            </div>
          </article>
        )}

        {page === 'contact' && (
          <div className="space-y-8">
            <div className="space-y-3 border-b border-slate-800 pb-6">
              <h1 className="font-athletic font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
                Contact
              </h1>
              <p className="text-base text-slate-300 leading-relaxed">
                Questions about Patrol Ready Performance, individual training, or fielding the platform to your department? Reach out directly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#0b1320] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center">
                    <Instagram className="w-5 h-5 text-blue-400" />
                  </div>
                  <h2 className="font-athletic font-bold text-xl uppercase tracking-wide text-white pt-1">
                    Instagram
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Fastest way to reach AJ Risner for department rollouts or quick questions.
                  </p>
                </div>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold transition-colors"
                >
                  <span>@ajrisner</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="bg-[#0b1320] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-blue-400" />
                  </div>
                  <h2 className="font-athletic font-bold text-xl uppercase tracking-wide text-white pt-1">
                    Direct Email
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    For account support, agency inquiries, or billing questions.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#080e18] border border-slate-800 rounded-xl">
                    <span className="font-mono text-xs text-slate-200 truncate">{CONTACT_EMAIL}</span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="p-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
                      aria-label="Copy email address"
                    >
                      {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send Email</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/90 bg-[#080e18] py-8 px-4 sm:px-6 text-sm text-slate-400">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-slate-400">&copy; 2026 Patrol Ready Performance</p>
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('privacy');
              }}
              className={`hover:text-white transition-colors ${page === 'privacy' ? 'text-white font-semibold' : ''}`}
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('terms');
              }}
              className={`hover:text-white transition-colors ${page === 'terms' ? 'text-white font-semibold' : ''}`}
            >
              Terms
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className={`hover:text-white transition-colors ${page === 'contact' ? 'text-white font-semibold' : ''}`}
            >
              Contact
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram: @ajrisner
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
};
