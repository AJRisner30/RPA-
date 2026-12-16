import React, { useState, useEffect, useRef } from 'react';
import {
  Dumbbell,
  Flame,
  Calculator,
  History,
  TrendingUp,
  Mail,
  Instagram,
  ExternalLink,
  Zap,
  Cloud,
  LogOut,
  Award,
  ShieldCheck,
  Lock,
  Compass,
  MessageSquare,
  ChevronDown,
  SlidersHorizontal,
  BatteryCharging,
  UserCheck,
} from 'lucide-react';
import { PatrolReadyCompanyEmblem } from './BrandingLogos';
import { AthleteProfile } from '../utils/athleteAuth';
import { useFirebase } from '../context/FirebaseContext';
import { useUserTier } from '../hooks/useUserTier';

export type TabType =
  | 'workouts'
  | 'officer_portal'
  | 'warmups'
  | 'calculator'
  | 'logs'
  | 'graphs'
  | 'contact';

interface NavbarProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  onStartActiveWorkout: () => void;
  currentAthlete?: AthleteProfile;
  onOpenAthleteModal: () => void;
  onOpenQuestionnaire?: () => void;
  onOpenPricingModal?: () => void;
  onOpenAndroidAppModal?: () => void;
  onOpenAIGenerator?: () => void;
  onOpenGuidedTour?: () => void;
  onOpenCoachChat?: () => void;
  onOpenDailyReadiness?: () => void;
  readinessScore?: number;
  readinessTier?: string;
  hasOfficerProgram?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  currentAthlete,
  onOpenAthleteModal,
  onOpenQuestionnaire,
  onOpenPricingModal,
  onOpenAIGenerator,
  onOpenGuidedTour,
  onOpenCoachChat,
  onOpenDailyReadiness,
  readinessScore,
  readinessTier,
  hasOfficerProgram = false,
}) => {
  const { user, isCloudConnected, authError, signOutUser } = useFirebase();
  const { tier, hasActiveAccess, isTrialActive, isTrialExpired, isExempt } = useUserTier();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isCoach = Boolean(
    user?.email && user.email.trim().toLowerCase() === 'risneraryan@gmail.com'
  );

  const tabs: Array<{ id: TabType; label: string; icon: any }> = [
    { id: 'workouts', label: 'Workouts', icon: Dumbbell },
    ...(isCoach
      ? [{ id: 'officer_portal' as TabType, label: 'Officer Portal', icon: ShieldCheck }]
      : hasOfficerProgram
      ? [{ id: 'officer_portal' as TabType, label: 'My Duty Protocol', icon: ShieldCheck }]
      : []),
    { id: 'warmups', label: 'Warm-Ups', icon: Flame },
    { id: 'calculator', label: 'Calculators', icon: Calculator },
    { id: 'logs', label: 'Logs', icon: History },
    { id: 'graphs', label: 'Progress', icon: TrendingUp },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  const isLocked = !hasActiveAccess && !isExempt;

  return (
    <header className="sticky top-0 z-30 bg-[#090f1b]/95 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('workouts')}
          className="flex items-center gap-2 shrink-0 select-none cursor-pointer text-left"
        >
          <PatrolReadyCompanyEmblem size="xs" className="h-7 w-auto" />
          <span className="font-athletic font-black uppercase tracking-wider text-white text-sm sm:text-base leading-none">
            Patrol Ready
          </span>
        </button>

        {/* Clean Borderless Primary Navigation (Desktop / Tablet) */}
        <nav
          className="hidden md:flex items-center gap-1 overflow-x-auto no-scrollbar"
          aria-label="Main Navigation"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (isLocked) {
                    onOpenPricingModal?.();
                    return;
                  }
                  onSelectTab(tab.id);
                }}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-blue-600/15 text-white'
                    : isLocked
                    ? 'text-slate-500 hover:text-amber-300'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
                title={isLocked ? 'Activate trial or subscribe to access' : tab.label}
              >
                {isLocked ? (
                  <Lock className="w-3.5 h-3.5 text-amber-400/80 shrink-0" />
                ) : (
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? 'text-blue-400' : 'text-slate-500'
                    }`}
                  />
                )}
                <span>{tab.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-blue-400 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Uncluttered Right Utility Cluster: Ask Coach + Trial Alert (if needed) + Account/Tools Menu */}
        <div className="flex items-center gap-2 shrink-0">
          {isLocked && onOpenPricingModal && (
            <button
              type="button"
              onClick={onOpenPricingModal}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition cursor-pointer ${
                isTrialExpired
                  ? 'bg-red-950/80 border-red-500/60 text-red-200 hover:bg-red-900/80'
                  : 'bg-amber-950/70 border-amber-500/50 text-amber-200 hover:bg-amber-900/70'
              }`}
            >
              <Lock className="w-3 h-3" />
              <span>{isTrialExpired ? 'Subscribe' : 'Start Trial'}</span>
            </button>
          )}

          {onOpenCoachChat && (
            <button
              type="button"
              onClick={onOpenCoachChat}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/15 hover:bg-blue-600/25 border border-blue-500/35 text-blue-200 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
              title="Ask Patrol Ready Coach about programs, volume, intensity, or swaps"
            >
              <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">Ask Coach</span>
            </button>
          )}

          {/* Compact Officer Account & Tools Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs text-white transition-colors cursor-pointer"
              title={`Account, Readiness (${readinessScore ?? 85}%) & Training Tools`}
            >
              <div
                className={`w-6 h-6 rounded-md bg-gradient-to-tr ${
                  currentAthlete?.avatarColor || 'from-blue-600 to-blue-400'
                } flex items-center justify-center text-[10px] font-bold text-white shrink-0`}
              >
                {currentAthlete ? currentAthlete.name.charAt(0).toUpperCase() : 'P'}
              </div>
              <div className="hidden sm:flex flex-col items-start leading-tight">
                <span className="font-semibold text-white truncate max-w-[96px]">
                  {currentAthlete ? currentAthlete.name.split(' ')[0] : 'Officer'}
                </span>
                {readinessScore !== undefined && (
                  <span
                    className={`text-[10px] font-mono tabular-nums ${
                      readinessScore >= 85
                        ? 'text-emerald-400'
                        : readinessScore >= 70
                        ? 'text-blue-400'
                        : 'text-amber-400'
                    }`}
                  >
                    {readinessScore}% Ready
                  </span>
                )}
              </div>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                  menuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-64 rounded-xl bg-slate-950 border border-slate-800 shadow-2xl py-1.5 z-50 text-xs"
              >
                {/* Account Summary */}
                <div className="px-3.5 py-2.5 border-b border-slate-800/80">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-white truncate">
                      {currentAthlete?.name || 'Officer'}
                    </span>
                    <span className="text-[10px] font-mono uppercase text-blue-400">
                      {isTrialActive ? 'Trial Pro' : tier}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-0.5 truncate">
                    <Cloud
                      className={`w-3 h-3 shrink-0 ${
                        authError
                          ? 'text-red-400'
                          : user || isCloudConnected
                          ? 'text-emerald-400'
                          : 'text-slate-500'
                      }`}
                    />
                    <span className="truncate">
                      {authError
                        ? 'Sync attention needed'
                        : user?.email || 'Cloud synced'}
                    </span>
                  </div>
                </div>

                {/* Primary Training Tools */}
                <div className="py-1 border-b border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenAthleteModal();
                    }}
                    className="w-full px-3.5 py-2 text-left text-slate-200 hover:bg-slate-900 hover:text-white flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <UserCheck className="w-3.5 h-3.5 text-blue-400" />
                      <span>Officer Profile &amp; Readiness</span>
                    </span>
                    {readinessScore !== undefined && (
                      <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                        {readinessScore}%
                      </span>
                    )}
                  </button>

                  {onOpenDailyReadiness && (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenDailyReadiness();
                      }}
                      className="w-full px-3.5 py-2 text-left text-slate-200 hover:bg-slate-900 hover:text-white flex items-center gap-2 cursor-pointer"
                      title={readinessTier || 'Update today’s sleep, soreness, and shift stress'}
                    >
                      <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Daily Readiness Check-In</span>
                    </button>
                  )}

                  {onOpenQuestionnaire && (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenQuestionnaire();
                      }}
                      className="w-full px-3.5 py-2 text-left text-slate-200 hover:bg-slate-900 hover:text-white flex items-center gap-2 cursor-pointer"
                    >
                      <Award className="w-3.5 h-3.5 text-amber-400" />
                      <span>PFT Score Program Matcher</span>
                    </button>
                  )}

                  {onOpenAIGenerator && (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenAIGenerator();
                      }}
                      className="w-full px-3.5 py-2 text-left text-slate-200 hover:bg-slate-900 hover:text-white flex items-center gap-2 cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400" />
                      <span>Adapt Program (AI)</span>
                    </button>
                  )}

                  {onOpenGuidedTour && (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenGuidedTour();
                      }}
                      className="w-full px-3.5 py-2 text-left text-slate-200 hover:bg-slate-900 hover:text-white flex items-center gap-2 cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Guided App Tour</span>
                    </button>
                  )}

                  {onOpenPricingModal && (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenPricingModal();
                      }}
                      className="w-full px-3.5 py-2 text-left text-slate-200 hover:bg-slate-900 hover:text-white flex items-center gap-2 cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      <span>Membership &amp; Plan</span>
                    </button>
                  )}
                </div>

                {/* Partner & Social Links */}
                <div className="py-1 border-b border-slate-800/80">
                  <a
                    href="https://50callabz.com/risner55"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-3.5 py-2 text-left text-amber-300/90 hover:bg-slate-900 hover:text-amber-200 flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      <span>50 Cal Labz (PATROLREADY)</span>
                    </span>
                    <ExternalLink className="w-3 h-3 text-slate-500" />
                  </a>
                  <a
                    href="https://www.instagram.com/ajrisner"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-3.5 py-2 text-left text-slate-300 hover:bg-slate-900 hover:text-white flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <Instagram className="w-3.5 h-3.5 text-blue-400" />
                      <span>@ajrisner</span>
                    </span>
                    <ExternalLink className="w-3 h-3 text-slate-500" />
                  </a>
                </div>

                {/* Sign Out */}
                {user && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        signOutUser();
                      }}
                      className="w-full px-3.5 py-2 text-left text-red-400 hover:bg-red-950/40 hover:text-red-300 flex items-center gap-2 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
