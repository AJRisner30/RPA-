import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  RefreshCw,
  X,
} from 'lucide-react';
import { PatrolReadyCompanyEmblem } from './BrandingLogos';
import { useFirebase } from '../context/FirebaseContext';
import { getSelectableAthletes, registerAthlete, setCurrentAthlete } from '../utils/athleteAuth';

export type PublicAuthMode = 'signin' | 'signup' | 'set_password';

interface PublicAuthModalProps {
  isOpen: boolean;
  initialMode: PublicAuthMode;
  onClose: () => void;
  onOpenPricingModal?: () => void;
  onOpenCodeModal?: () => void;
}

export const PublicAuthModal: React.FC<PublicAuthModalProps> = ({
  isOpen,
  initialMode,
  onClose,
  onOpenPricingModal,
  onOpenCodeModal,
}) => {
  const {
    signInWithEmail,
    signUpWithEmail,
    sendPasswordSetupEmail,
    isAuthenticating,
    authError,
    clearAuthError,
  } = useFirebase();

  const [mode, setMode] = useState<PublicAuthMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [resetSuccessEmail, setResetSuccessEmail] = useState<string | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setLocalError(null);
      setResetSuccessEmail(null);
      clearAuthError();
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const switchMode = (nextMode: PublicAuthMode) => {
    setMode(nextMode);
    setLocalError(null);
    setResetSuccessEmail(null);
    clearAuthError();
  };

  const syncAthleteAfterAuth = (userEmail: string, displayName?: string) => {
    try {
      const existing = getSelectableAthletes();
      let matched = existing.find((a) => (a.email || '').toLowerCase() === userEmail.toLowerCase());
      if (!matched) {
        const defaultName =
          displayName ||
          (userEmail.toLowerCase() === 'risneraryan@gmail.com'
            ? 'Coach AJ Risner'
            : userEmail.split('@')[0]);
        matched = registerAthlete({
          name: defaultName,
          email: userEmail,
          experienceLevel: 'Intermediate',
          primaryGoal: 'Hybrid Athlete',
          weightLbs: 185,
        });
      } else {
        setCurrentAthlete(matched.id);
      }
    } catch (err) {
      console.warn('[PublicAuthModal] Athlete sync note:', err);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAuthError();
    setLocalError(null);
    setResetSuccessEmail(null);

    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setLocalError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setLocalError('Please enter your password.');
      return;
    }

    try {
      const user = await signInWithEmail(cleanEmail, password);
      if (user) {
        syncAthleteAfterAuth(user.email || cleanEmail, user.displayName || undefined);
      }
    } catch {
      // Auth error is captured in FirebaseContext
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAuthError();
    setLocalError(null);
    setResetSuccessEmail(null);

    const cleanEmail = email.trim();
    const cleanName = fullName.trim();

    if (!cleanName) {
      setLocalError('Please enter your full name or rank.');
      return;
    }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setLocalError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setLocalError('Passwords do not match. Please re-enter.');
      return;
    }

    try {
      const user = await signUpWithEmail(cleanEmail, password, cleanName);
      if (user) {
        syncAthleteAfterAuth(cleanEmail, cleanName);
        try {
          localStorage.setItem('patrol_ready_show_tour', 'true');
          localStorage.setItem('patrol_ready_tour_trigger_reason', 'signup');
        } catch {
          // Ignore storage restrictions
        }
      }
    } catch {
      // Auth error is captured in FirebaseContext
    }
  };

  const handleSendResetEmail = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    clearAuthError();
    setLocalError(null);

    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setLocalError('Please enter the email address associated with your account.');
      return;
    }

    try {
      await sendPasswordSetupEmail(cleanEmail);
      setResetSuccessEmail(cleanEmail);
    } catch {
      // Handled by FirebaseContext
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="public-auth-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#0b1320] border border-slate-700/80 rounded-2xl p-6 sm:p-7 shadow-2xl relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-5 pr-8">
          <PatrolReadyCompanyEmblem size="sm" />
          <div>
            <h2
              id="public-auth-modal-title"
              className="font-athletic font-black text-2xl uppercase tracking-wide text-white leading-tight"
            >
              {mode === 'signup' && 'Start your 14-day free trial'}
              {mode === 'signin' && 'Sign in to Patrol Ready'}
              {mode === 'set_password' && 'Set or reset password'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {mode === 'signup' && '$0 today · No card required · Cancel anytime'}
              {mode === 'signin' && 'Enter your email and password to continue.'}
              {mode === 'set_password' && 'Enter your email to receive a password link.'}
            </p>
          </div>
        </div>

        {/* Validation Error */}
        {localError && (
          <div className="mb-4 p-3 bg-red-950/60 border border-red-500/50 rounded-xl text-xs text-red-200 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>{localError}</span>
          </div>
        )}

        {/* Firebase Auth Error */}
        {authError && (
          <div className="mb-4 p-3.5 bg-red-950/50 border border-red-500/50 rounded-xl text-left">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-200 space-y-2 flex-1">
                <p className="leading-snug text-slate-200">{authError.message}</p>

                {authError.isAccountExists && (
                  <div className="pt-2 border-t border-red-800/60 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-amber-300">
                      Need to set or reset a password for this email?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('set_password');
                        handleSendResetEmail();
                      }}
                      className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-[11px] cursor-pointer shrink-0"
                    >
                      Send link
                    </button>
                  </div>
                )}

                {authError.isInvalidCredential && (
                  <div className="pt-2 border-t border-red-800/60">
                    <button
                      type="button"
                      onClick={() => switchMode('set_password')}
                      className="text-[11px] text-blue-400 hover:text-blue-300 underline font-semibold cursor-pointer"
                    >
                      Forgot password or previously used Google sign-in? Set password &rarr;
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Password Reset Success */}
        {resetSuccessEmail && (
          <div className="mb-4 p-4 bg-emerald-950/50 border border-emerald-500/60 rounded-xl text-left space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs sm:text-sm">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Password link sent</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              We sent a secure password setup link to <strong className="text-white">{resetSuccessEmail}</strong>. Check your inbox and spam folder, set your password, then return here to sign in.
            </p>
            <button
              type="button"
              onClick={() => switchMode('signin')}
              className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs cursor-pointer"
            >
              Return to sign in
            </button>
          </div>
        )}

        {/* SIGN UP (14-Day Free Trial Flow) */}
        {mode === 'signup' && (
          <form onSubmit={handleSignUp} className="space-y-3.5">
            <div>
              <label className="block text-slate-300 text-xs font-semibold mb-1">
                Full Name or Rank
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Officer Alex Morgan"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-[#070d18] border border-slate-700 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-slate-300 text-xs font-semibold mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#070d18] border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 text-xs font-semibold mb-1">
                  Password (min 6 chars)
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Create password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#070d18] border border-slate-700 rounded-xl pl-9 pr-9 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-200 cursor-pointer p-0.5"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 text-xs font-semibold mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-[#070d18] border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
            >
              {isAuthenticating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Start your 14-day free trial</span>
              )}
            </button>

            <div className="pt-3 border-t border-slate-800/80 text-center space-y-2">
              <p className="text-xs text-slate-400">
                Already a member?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('signin')}
                  className="text-blue-400 hover:text-blue-300 font-semibold underline cursor-pointer"
                >
                  Sign in
                </button>
              </p>
              {(onOpenCodeModal || onOpenPricingModal) && (
                <div className="flex items-center justify-center gap-3 text-xs text-slate-400">
                  {onOpenCodeModal && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenCodeModal();
                      }}
                      className="text-amber-400 hover:text-amber-300 font-semibold cursor-pointer"
                    >
                      Have an Agency Code?
                    </button>
                  )}
                  {onOpenCodeModal && onOpenPricingModal && <span className="text-slate-700">&middot;</span>}
                  {onOpenPricingModal && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenPricingModal();
                      }}
                      className="text-slate-400 hover:text-white underline cursor-pointer"
                    >
                      Subscription details
                    </button>
                  )}
                </div>
              )}
            </div>
          </form>
        )}

        {/* SIGN IN */}
        {mode === 'signin' && (
          <form onSubmit={handleSignIn} className="space-y-3.5">
            <div>
              <label className="block text-slate-300 text-xs font-semibold mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#070d18] border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-slate-300 text-xs font-semibold">Password</label>
                <button
                  type="button"
                  onClick={() => switchMode('set_password')}
                  className="text-xs text-blue-400 hover:text-blue-300 underline cursor-pointer"
                >
                  Forgot / Set password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#070d18] border border-slate-700 rounded-xl pl-9 pr-10 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-200 cursor-pointer p-0.5"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
            >
              {isAuthenticating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Sign in</span>
                </>
              )}
            </button>

            <div className="pt-3 border-t border-slate-800/80 text-center space-y-2">
              <p className="text-xs text-slate-400">
                New to Patrol Ready?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className="text-blue-400 hover:text-blue-300 font-semibold underline cursor-pointer"
                >
                  Start your 14-day free trial
                </button>
              </p>
              {onOpenCodeModal && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCodeModal();
                  }}
                  className="text-xs text-amber-400 hover:text-amber-300 font-semibold cursor-pointer"
                >
                  Have an Agency Code?
                </button>
              )}
            </div>
          </form>
        )}

        {/* SET / RESET PASSWORD */}
        {mode === 'set_password' && (
          <form onSubmit={handleSendResetEmail} className="space-y-4">
            <div className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed flex items-start gap-2.5">
              <KeyRound className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <p>
                Enter your account email below (including if you previously signed in with Google). We will send you a secure link to set or reset your password.
              </p>
            </div>

            <div>
              <label className="block text-slate-300 text-xs font-semibold mb-1">
                Account Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#070d18] border border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => switchMode('signin')}
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs sm:text-sm transition-colors cursor-pointer"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={isAuthenticating}
                className="flex-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isAuthenticating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <span>Send password link</span>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
