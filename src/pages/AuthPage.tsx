import { useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Lock, Mail, User as UserIcon } from 'lucide-react';
import { VeflixWordmark } from '../components/Navbar';
import { useAuth, type SocialProviderId } from '../context/AuthContext';

export type AuthMode = 'signin' | 'signup' | 'reset';

interface AuthPageProps {
  initialMode: AuthMode;
  onSuccess: () => void;
  onBackHome?: () => void;
  onSignLater?: () => void;
  isGate?: boolean;
}

const PROVIDER_NAMES: Record<SocialProviderId, string> = {
  google: 'Google',
  facebook: 'Facebook',
  discord: 'Discord (OpenID Connect)',
  github: 'GitHub',
  twitter: 'X (Twitter)',
};

function getReadableAuthError(err: unknown, provider?: SocialProviderId): string {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('auth/invalid-credential') || raw.includes('auth/wrong-password')) {
    return 'Incorrect email or password. Please check your credentials and try again.';
  }
  if (raw.includes('auth/user-not-found')) {
    return 'No VeloraStream account exists with that email address.';
  }
  if (raw.includes('auth/email-already-in-use')) {
    return 'An account with this email already exists. Try signing in instead.';
  }
  if (raw.includes('auth/weak-password')) {
    return 'Password should be at least 6 characters long.';
  }
  if (raw.includes('auth/invalid-email')) {
    return 'Please enter a valid email address.';
  }
  if (raw.includes('auth/popup-closed-by-user')) {
    return 'Sign-in popup was closed before finishing.';
  }
  if (raw.includes('auth/unauthorized-domain')) {
    return `This domain (${window.location.hostname}) is not authorized in Firebase Auth yet. Add it in Firebase Console → Authentication → Settings → Authorized domains.`;
  }
  if (raw.includes('auth/account-exists-with-different-credential')) {
    return 'An account already exists with this email using a different sign-in provider.';
  }
  if (
    raw.includes('auth/operation-not-allowed') ||
    raw.includes('auth/configuration-not-found')
  ) {
    if (provider) {
      return `${PROVIDER_NAMES[provider]} sign-in is not yet enabled in your Firebase Console (Authentication → Sign-in method). Use Continue with Google or Sign in later below, or enable ${PROVIDER_NAMES[provider]} in Firebase Console.`;
    }
    return 'Email/Password sign-in is not yet enabled in your Firebase Console (Authentication → Sign-in method). Use Continue with Google or Sign in later below, or enable Email/Password in Firebase Console.';
  }
  return raw;
}

export function AuthPage({
  initialMode,
  onSuccess,
  onBackHome,
  onSignLater,
  isGate = false,
}: AuthPageProps) {
  const { signInWithProvider, signInWithEmail, signUpWithEmail, resetPassword } = useAuth();
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setErrorMsg('');
    setInfoMsg('');
  };

  const validateEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    if (!validateEmail(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (mode === 'reset') {
      setSubmitting(true);
      try {
        await resetPassword(email);
        setInfoMsg(`Password reset email sent to ${email.trim()}. Check your inbox.`);
      } catch (err) {
        setErrorMsg(getReadableAuthError(err));
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'signup') {
      if (name.trim().length < 2) {
        setErrorMsg('Please enter your full name (at least 2 characters).');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (mode === 'signin') {
        await signInWithEmail(email, password);
        onSuccess();
      } else {
        await signUpWithEmail(name, email, password);
        setInfoMsg('Account created! Opening VeloraStream...');
        window.setTimeout(() => onSuccess(), 600);
      }
    } catch (err) {
      setErrorMsg(getReadableAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSocialLogin = async (providerId: SocialProviderId) => {
    setErrorMsg('');
    setInfoMsg('');
    setSubmitting(true);
    try {
      await signInWithProvider(providerId);
      onSuccess();
    } catch (err) {
      setErrorMsg(getReadableAuthError(err, providerId));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-center bg-[#08080A] px-4 py-20">
      {/* Cinematic Background Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/src/assets/images/cinema_ramayana_epic_1795949219318.jpg"
          alt=""
          className="h-full w-full scale-105 object-cover opacity-25 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08080A]/90 via-[#08080A]/75 to-[#08080A]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,9,20,0.12),transparent_60%)]" />
      </div>

      {/* Top Gate Header with Veflix Wordmark */}
      {isGate && (
        <header className="absolute inset-x-0 top-0 z-20 mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-12">
          <VeflixWordmark className="h-8 w-auto md:h-9" />
          <div className="flex items-center gap-3">
            {onSignLater && (
              <button
                type="button"
                onClick={onSignLater}
                className="cursor-pointer rounded-md border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/40 hover:text-white"
              >
                Sign in later
              </button>
            )}
            <button
              type="button"
              onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
              className="cursor-pointer rounded-md bg-[#E50914] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#F40612]"
            >
              {mode === 'signin' ? 'Sign Up' : 'Sign In'}
            </button>
          </div>
        </header>
      )}

      <div className="relative z-10 mx-auto w-full max-w-md rounded-2xl border border-white/15 bg-[#101014]/92 p-7 shadow-[0_32px_90px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-9">
        {!isGate && onBackHome && (
          <button
            type="button"
            onClick={onBackHome}
            className="mb-6 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to VeloraStream</span>
          </button>
        )}

        <p className="text-xs font-semibold text-[#E50914]">
          Fresh Entertainment. Anytime.
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-white">
          {mode === 'signin'
            ? 'Sign In to VeloraStream'
            : mode === 'signup'
            ? 'Create Account'
            : 'Reset Password'}
        </h1>
        <p className="mt-1.5 text-sm text-zinc-400">
          {mode === 'signin'
            ? 'Sign in to sync your watchlist, or continue as a guest.'
            : mode === 'signup'
            ? 'Create your VeloraStream account to unlock all movies and your watchlist.'
            : 'Enter your account email and we will send a password reset link.'}
        </p>

        {errorMsg && (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs leading-relaxed text-red-200"
          >
            {errorMsg}
          </div>
        )}

        {infoMsg && (
          <div
            role="status"
            className="mt-5 flex items-start gap-2.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs leading-relaxed text-emerald-200"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <span>{infoMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          {mode === 'signup' && (
            <div>
              <label htmlFor="auth-name" className="block text-xs font-medium text-zinc-300">
                Full Name
              </label>
              <div className="mt-1.5 flex items-center gap-2.5 rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 focus-within:border-[#E50914]">
                <UserIcon className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  required
                  maxLength={80}
                  className="w-full bg-transparent text-sm text-white placeholder-zinc-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-medium text-zinc-300">
              Email Address
            </label>
            <div className="mt-1.5 flex items-center gap-2.5 rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 focus-within:border-[#E50914]">
              <Mail className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                maxLength={254}
                className="w-full bg-transparent text-sm text-white placeholder-zinc-600 focus:outline-none"
              />
            </div>
          </div>

          {mode !== 'reset' && (
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="auth-password" className="block text-xs font-medium text-zinc-300">
                  Password
                </label>
                {mode === 'signin' && (
                  <button
                    type="button"
                    onClick={() => switchMode('reset')}
                    className="cursor-pointer text-xs font-medium text-zinc-400 hover:text-white"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="mt-1.5 flex items-center gap-2.5 rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 focus-within:border-[#E50914]">
                <Lock className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
                <input
                  id="auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  required
                  minLength={6}
                  className="w-full bg-transparent text-sm text-white placeholder-zinc-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          {mode === 'signup' && (
            <div>
              <label htmlFor="auth-confirm" className="block text-xs font-medium text-zinc-300">
                Confirm Password
              </label>
              <div className="mt-1.5 flex items-center gap-2.5 rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 focus-within:border-[#E50914]">
                <Lock className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
                <input
                  id="auth-confirm"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  required
                  minLength={6}
                  className="w-full bg-transparent text-sm text-white placeholder-zinc-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-[#E50914] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F40612] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting
              ? 'Please wait...'
              : mode === 'signin'
              ? 'Sign In'
              : mode === 'signup'
              ? 'Create VeloraStream Account'
              : 'Send Reset Link'}
          </button>
        </form>

        {mode !== 'reset' && (
          <>
            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-xs text-zinc-500">or continue with</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* Primary Google Sign-In */}
            <button
              type="button"
              onClick={() => void handleSocialLogin('google')}
              disabled={submitting}
              className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-white/20 bg-white/8 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/14 disabled:opacity-60"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                <path
                  fill="#EA4335"
                  d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.2 14.7 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12S6.6 21.8 12 21.8c6.9 0 9.5-4.8 9.5-7.3 0-.5-.1-.9-.1-1.3H12z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            {/* Additional Social Providers: Facebook, Discord, GitHub, X */}
            <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <button
                type="button"
                onClick={() => void handleSocialLogin('facebook')}
                disabled={submitting}
                aria-label="Continue with Facebook"
                className="flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#1877F2]/60 hover:bg-[#1877F2]/15 hover:text-white disabled:opacity-60"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-[#1877F2]" aria-hidden="true">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.19 2.24.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.89h-2.34v6.99C18.34 21.12 22 16.99 22 12z" />
                </svg>
                <span>Facebook</span>
              </button>

              <button
                type="button"
                onClick={() => void handleSocialLogin('discord')}
                disabled={submitting}
                aria-label="Continue with Discord"
                className="flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#5865F2]/60 hover:bg-[#5865F2]/15 hover:text-white disabled:opacity-60"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-[#5865F2]" aria-hidden="true">
                  <path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04A19.74 19.74 0 0 0 3.67 4.37a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.24.2.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.37 1.23 2a.08.08 0 0 0 .08.03 19.83 19.83 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42z" />
                </svg>
                <span>Discord</span>
              </button>

              <button
                type="button"
                onClick={() => void handleSocialLogin('github')}
                disabled={submitting}
                aria-label="Continue with GitHub"
                className="flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/40 hover:bg-white/15 hover:text-white disabled:opacity-60"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-white" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
                </svg>
                <span>GitHub</span>
              </button>

              <button
                type="button"
                onClick={() => void handleSocialLogin('twitter')}
                disabled={submitting}
                aria-label="Continue with X"
                className="flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/40 hover:bg-white/15 hover:text-white disabled:opacity-60"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 fill-white" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span>X</span>
              </button>
            </div>
          </>
        )}

        {/* Sign in later / Guest Option */}
        {onSignLater && (
          <button
            type="button"
            onClick={onSignLater}
            className="mt-4 flex min-h-10 w-full cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-transparent px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:bg-white/5 hover:text-white"
          >
            Sign in later · Continue as Guest
          </button>
        )}

        <div className="mt-5 border-t border-white/10 pt-4 text-center text-xs text-zinc-400">
          {mode === 'signin' ? (
            <p>
              New to VeloraStream?{' '}
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className="cursor-pointer font-semibold text-white hover:text-[#E50914]"
              >
                Sign up now
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => switchMode('signin')}
                className="cursor-pointer font-semibold text-white hover:text-[#E50914]"
              >
                Sign in
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
