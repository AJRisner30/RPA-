import React, { useEffect, useState } from 'react';
import {
  Activity,
  Calculator,
  ChevronDown,
  Footprints,
  Menu,
  ShieldAlert,
  TrendingUp,
  X,
} from 'lucide-react';
import { PatrolReadyCompanyEmblem } from './BrandingLogos';
import { PublicAuthModal, PublicAuthMode } from './PublicAuthModal';
import { PublicLegalPage, PublicPageRoute } from './PublicLegalPages';

interface SignInGateProps {
  onOpenPricingModal?: () => void;
  onOpenCodeModal?: () => void;
}

const INSTAGRAM_URL = 'https://www.instagram.com/ajrisner';

function getRouteFromPathname(pathname: string): PublicPageRoute {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  if (normalized === '/privacy' || normalized === '/privacy-policy') return 'privacy';
  if (normalized === '/terms' || normalized === '/terms-of-service') return 'terms';
  if (normalized === '/contact') return 'contact';
  return 'home';
}

function getPathFromRoute(route: PublicPageRoute): string {
  switch (route) {
    case 'privacy':
      return '/privacy';
    case 'terms':
      return '/terms';
    case 'contact':
      return '/contact';
    default:
      return '/';
  }
}

const FEATURES = [
  {
    title: 'Auto-Overload Engine — zero-guesswork progression',
    description:
      'Linear and auto-regulated weight jumps calculated per lift, so every session knows exactly what to add — and when not to.',
    icon: TrendingUp,
    spanClass: 'lg:col-span-3',
  },
  {
    title: 'Precision Load & Run Calculators',
    description:
      'Exact barbell and rep prescriptions matched to your target intensity, plus run targets matched to your current ability — not a generic chart.',
    icon: Calculator,
    spanClass: 'lg:col-span-3',
  },
  {
    title: 'Tactical Readiness Index',
    description:
      'Know your shift preparedness before you train. Readiness tracking that accounts for sleep, recovery, and volume gaps, so hard days land when you can actually absorb them.',
    icon: Activity,
    spanClass: 'lg:col-span-2',
  },
  {
    title: 'Adaptive AI Injury & Ability Engine',
    description:
      'Dealing with a bad knee, a torn labrum, or limited garage equipment? The engine swaps aggravating exercises, scales sets, reps, and effort to your ability level, and adjusts conditioning around your exact limitations — without throwing out the program.',
    icon: ShieldAlert,
    spanClass: 'lg:col-span-2',
  },
  {
    title: 'Ruck Progression & Workload Lab',
    description:
      'Load carriage is non-negotiable in tactical fitness. Log heavy ruck marches, monitor progressive overload, track pace efficiency, and see your aerobic power progress next to your gym work — against real standards, from a 5K recon ruck to the 12-mile Army and SOF standards.',
    icon: Footprints,
    spanClass: 'lg:col-span-2',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    number: '1',
    title: 'Start your free trial.',
    description: '14 days, $0 today, no card required.',
  },
  {
    number: '2',
    title: 'Tell it where you are.',
    description: 'Your ability level, equipment, injuries or limitations, and shift pattern.',
  },
  {
    number: '3',
    title: 'Train with intent.',
    description:
      "Follow the day's prescription, log it, and let the overload engine and readiness index adjust what comes next.",
  },
];

export const SignInGate: React.FC<SignInGateProps> = ({
  onOpenPricingModal,
  onOpenCodeModal,
}) => {
  const [route, setRoute] = useState<PublicPageRoute>(() =>
    typeof window !== 'undefined' ? getRouteFromPathname(window.location.pathname) : 'home'
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<PublicAuthMode>('signup');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getRouteFromPathname(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (nextRoute: PublicPageRoute) => {
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    try {
      const nextPath = getPathFromRoute(nextRoute);
      if (window.location.pathname !== nextPath) {
        window.history.pushState({}, '', nextPath);
      }
    } catch {
      // Ignore history API errors in restricted environments
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTrialFlow = () => {
    setMobileMenuOpen(false);
    setAuthModalMode('signup');
    setAuthModalOpen(true);
  };

  const openSignInFlow = () => {
    setMobileMenuOpen(false);
    setAuthModalMode('signin');
    setAuthModalOpen(true);
  };

  const faqItems: { question: string; answer: React.ReactNode }[] = [
    {
      question: 'Is this only for law enforcement?',
      answer:
        "It's built for active and prospective LEOs — and for departments that want to field an officer-wellness program to their officers. The training itself is tactical strength and conditioning: if your job demands strength, endurance, and readiness on a rotating schedule, it fits.",
    },
    {
      question: "What if I'm injured or coming back from one?",
      answer:
        "That's what the Adaptive AI Injury & Ability Engine is for. Tell it your limitations and it swaps aggravating movements, scales the work, and adjusts conditioning around them, so you keep training instead of shutting down. It's programming support, not medical advice — your doctor and PT still call the shots.",
    },
    {
      question: 'What equipment do I need?',
      answer:
        "Whatever you've got. Patrol Ready scales barbell work down to dumbbell and bodyweight options and adjusts conditioning around limited equipment, so a garage setup doesn't sideline your training.",
    },
    {
      question: 'How does the free trial work?',
      answer:
        "14 days, $0 today, no card required. When the trial ends, you'll be directed to the subscription page to choose Standard ($15/month) or Pro ($30/month, all features). If you don't subscribe, access ends — nothing auto-charges. Subscribers can cancel anytime through their Square subscription link.",
    },
    {
      question: 'How do I access it?',
      answer:
        'Start your trial right here in your browser — on your phone or desktop. Add it to your home screen for quick, app-like access with no app store required.',
    },
    {
      question: 'Can my department field Patrol Ready to our officers?',
      answer: (
        <>
          Yes. If you&apos;re the head of a department and want to field Patrol Ready to your
          officers, reach out on Instagram at{' '}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline"
          >
            @ajrisner
          </a>
          .
        </>
      ),
    },
  ];

  if (route !== 'home') {
    return (
      <>
        <PublicLegalPage
          page={route}
          onNavigate={navigateTo}
          onStartTrial={openTrialFlow}
          onSignIn={openSignInFlow}
        />
        <PublicAuthModal
          isOpen={authModalOpen}
          initialMode={authModalMode}
          onClose={() => setAuthModalOpen(false)}
          onOpenPricingModal={onOpenPricingModal}
          onOpenCodeModal={onOpenCodeModal}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#080e18] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">
      {/* 1. HEADER */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#080e18]/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-white hover:opacity-95 transition-opacity min-w-0"
          >
            <PatrolReadyCompanyEmblem size="sm" />
            <span className="font-athletic font-black text-base sm:text-lg tracking-wider uppercase truncate">
              Patrol Ready Performance
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300"
          >
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-white transition-colors">
              How it works
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={openSignInFlow}
              className="text-xs lg:text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Already a member? Sign in
            </button>
            <button
              type="button"
              onClick={openTrialFlow}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs lg:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              Start your 14-day free trial
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openSignInFlow}
              className="px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-[#0b1320] px-4 py-4 space-y-3">
            <nav className="flex flex-col gap-1 text-sm font-medium text-slate-200">
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-2 rounded-lg hover:bg-slate-800/70"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-2 rounded-lg hover:bg-slate-800/70"
              >
                How it works
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-2 rounded-lg hover:bg-slate-800/70"
              >
                Pricing
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-2 rounded-lg hover:bg-slate-800/70"
              >
                FAQ
              </a>
            </nav>
            <div className="pt-2 border-t border-slate-800 space-y-2.5">
              <button
                type="button"
                onClick={openTrialFlow}
                className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                Start your 14-day free trial
              </button>
              <button
                type="button"
                onClick={openSignInFlow}
                className="w-full py-2 text-center text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
              >
                Already a member? Sign in
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* 2. HERO */}
        <section className="relative border-b border-slate-800/80">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(37, 99, 235, 0.18), transparent 70%)',
            }}
          />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-24">
            <h1
              className="font-athletic font-black uppercase tracking-tight text-white leading-[1.03] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.4rem, 6vw, 4.35rem)' }}
            >
              Built for the shift. Ready for the call.
            </h1>

            <div className="mt-6 space-y-4 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
              <p>
                Patrol Ready Performance is tactical strength and conditioning for law-enforcement
                officers — duty-ready training that fits around shift work, with
                progressive-overload tracking and readiness scores built in.
              </p>
              <p className="text-slate-400">
                Most fitness apps are built for bodybuilders resting 8 hours a night. They
                don&apos;t calculate for 25 lbs of duty gear, back-to-back night shifts, or the
                explosive demand of a sudden foot pursuit. This one does.
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="button"
                onClick={openTrialFlow}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-base transition-colors cursor-pointer text-center"
              >
                Start your 14-day free trial
              </button>
            </div>

            <p className="mt-3.5 text-sm text-slate-400">
              $0 today &middot; No card required &middot; Cancel anytime
            </p>

            <p className="mt-4 text-sm text-slate-400">
              <button
                type="button"
                onClick={openSignInFlow}
                className="text-slate-300 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
              >
                Already a member? Sign in
              </button>
            </p>
          </div>
        </section>

        {/* 3. THE PROBLEM */}
        <section className="border-b border-slate-800/80 bg-[#0b1320]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <h2 className="font-athletic font-black uppercase tracking-tight text-2xl sm:text-4xl text-white [text-wrap:balance]">
              Training like a bodybuilder doesn&apos;t prepare you for the job.
            </h2>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
              Patrol Ready builds the chassis before the call drops: strength that carries gear,
              conditioning that survives shift work, and programming that adapts when your body — or
              your schedule — doesn&apos;t cooperate.
            </p>
          </div>
        </section>

        {/* 4. FEATURES */}
        <section id="features" className="scroll-mt-20 border-b border-slate-800/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <h2 className="font-athletic font-black uppercase tracking-tight text-3xl sm:text-4xl text-white">
              Features
            </h2>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className={`bg-[#0b1320] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between ${feature.spanClass}`}
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5 text-blue-400" />
                      </div>
                      <h3 className="font-athletic font-bold uppercase tracking-wide text-xl sm:text-2xl text-white leading-snug">
                        {feature.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. HOW IT WORKS */}
        <section id="how-it-works" className="scroll-mt-20 border-b border-slate-800/80 bg-[#0b1320]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <h2 className="font-athletic font-black uppercase tracking-tight text-3xl sm:text-4xl text-white">
              How it works
            </h2>

            <ol className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="bg-[#080e18] border border-slate-800 rounded-2xl p-6 space-y-3"
                >
                  <span className="font-athletic font-black text-3xl text-blue-400 tabular-nums block">
                    0{step.number}
                  </span>
                  <h3 className="font-athletic font-bold uppercase tracking-wide text-xl sm:text-2xl text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. WHO BUILT THIS (COACH SECTION) */}
        <section className="border-b border-slate-800/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
              <div className="md:col-span-8 space-y-4">
                <h2 className="font-athletic font-black uppercase tracking-tight text-3xl sm:text-4xl text-white [text-wrap:balance]">
                  Built by an officer, for officers.
                </h2>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  I&apos;m AJ Risner (
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline underline-offset-4"
                  >
                    @ajrisner
                  </a>
                  ) — ultra-marathon runner, ISSA Elite Trainer, and military athlete. I built
                  Patrol Ready Performance myself, as an active-duty soldier and former LEO with an
                  education in fitness and computer science, with one goal: be useful to every
                  single officer who wants to get better, regardless of their situation.
                </p>
              </div>

              <div className="md:col-span-4 flex justify-start md:justify-end">
                <div className="w-full max-w-[240px] bg-[#0b1320] border border-slate-800 rounded-2xl p-6 flex flex-col items-center text-center gap-3">
                  <PatrolReadyCompanyEmblem size="lg" />
                  <div className="space-y-0.5">
                    <p className="font-athletic font-bold uppercase tracking-wider text-base text-white">
                      AJ Risner
                    </p>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-blue-400 hover:text-blue-300 underline"
                    >
                      @ajrisner
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. BE AMONG THE FIRST */}
        <section className="border-b border-slate-800/80 bg-[#0b1320]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-4">
            <h2 className="font-athletic font-black uppercase tracking-tight text-3xl sm:text-4xl text-white">
              Be among the first
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Patrol Ready is new, and it&apos;s built in the open. Start with the free trial, train
              through a full two weeks of programming, and judge it the only way that matters: by
              whether you show up to shift stronger, fitter, and more ready than you did before. No
              card up front, and no charge waiting at the end of the trial — when the 14 days are
              up, you choose a plan or you walk away.
            </p>
          </div>
        </section>

        {/* 8. PRICING */}
        <section id="pricing" className="scroll-mt-20 border-b border-slate-800/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <div className="max-w-2xl">
              <h2 className="font-athletic font-black uppercase tracking-tight text-3xl sm:text-4xl text-white">
                Start free for 14 days.
              </h2>
              <p className="mt-2 text-base sm:text-lg text-slate-300">
                $0 today, no card required.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Standard */}
              <div className="bg-[#0b1320] border border-slate-800 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-athletic font-bold uppercase tracking-wide text-2xl text-white">
                    Standard — <span className="tabular-nums">$15/month</span>
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                    Billed monthly. The core Patrol Ready training experience.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openTrialFlow}
                  className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  Start your 14-day free trial
                </button>
              </div>

              {/* Pro */}
              <div className="bg-[#0b1320] border border-blue-500/60 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-athletic font-bold uppercase tracking-wide text-2xl text-white">
                    Pro — <span className="tabular-nums">$30/month</span>
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                    Billed monthly. Every Patrol Ready feature unlocked.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openTrialFlow}
                  className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  Start your 14-day free trial
                </button>
              </div>
            </div>

            <div className="mt-8 space-y-3 max-w-3xl text-sm sm:text-base text-slate-300 leading-relaxed">
              <p>
                When your 14-day trial ends, you&apos;ll be directed to the subscription page to
                choose Standard or Pro. If you don&apos;t subscribe, your access ends — there&apos;s
                no surprise charge, because you never gave a card to start.
              </p>
              <p>
                Cancel anytime through your Square subscription link. No calls, no retention script,
                no hoops.
              </p>
              <p className="pt-1 text-slate-300">
                Head of a department and want to field Patrol Ready to your officers? Reach out on
                Instagram at{' '}
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline underline-offset-4"
                >
                  @ajrisner
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section id="faq" className="scroll-mt-20 border-b border-slate-800/80 bg-[#0b1320]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <h2 className="font-athletic font-black uppercase tracking-tight text-3xl sm:text-4xl text-white">
              FAQ
            </h2>

            <div className="mt-8 divide-y divide-slate-800 border-t border-b border-slate-800">
              {faqItems.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="font-semibold text-base sm:text-lg text-white">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-blue-400' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed pr-6">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. FINAL CTA */}
        <section className="border-b border-slate-800/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
            <h2
              className="font-athletic font-black uppercase tracking-tight text-white [text-wrap:balance]"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              The standard doesn&apos;t change. Your plan can.
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed">
              Start your 14-day free trial. $0 today, no card required, cancel anytime.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={openTrialFlow}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-base transition-colors cursor-pointer"
              >
                Start your 14-day free trial
              </button>
              <button
                type="button"
                onClick={openSignInFlow}
                className="text-sm text-slate-300 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
              >
                Already a member? Sign in
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 11. FOOTER */}
      <footer className="bg-[#080e18] py-8 px-4 sm:px-6 text-sm text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-slate-400">&copy; 2026 Patrol Ready Performance</p>
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
          >
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('privacy');
              }}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('terms');
              }}
              className="hover:text-white transition-colors"
            >
              Terms
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('contact');
              }}
              className="hover:text-white transition-colors"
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

      {/* Auth Modal (Trial Sign-Up, Sign-In, Password Setup/Reset) */}
      <PublicAuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        onClose={() => setAuthModalOpen(false)}
        onOpenPricingModal={onOpenPricingModal}
        onOpenCodeModal={onOpenCodeModal}
      />
    </div>
  );
};
