import { useState } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { VeflixWordmark } from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

export type AuthMode = 'signin' | 'signup';

interface AuthPageProps {
  initialMode: AuthMode;
  onSuccess: () => void;
  onBackHome?: () => void;
  onSignLater?: () => void;
  isGate?: boolean;
}

function getReadableAuthError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('auth/popup-closed-by-user')) {
    return 'Google sign-in popup was closed before completing.';
  }
  if (raw.includes('auth/cancelled-popup-request')) {
    return 'Previous sign-in request was cancelled. Please click Continue with Google again.';
  }
  if (raw.includes('auth/popup-blocked')) {
    return 'Your browser blocked the Google sign-in popup. Please allow popups for this site and try again.';
  }
  if (raw.includes('auth/unauthorized-domain')) {
    return `This domain (${window.location.hostname}) is not authorized in Firebase Authentication. Add it under Firebase Console → Authentication → Settings → Authorized domains.`;
  }
  if (raw.includes('auth/network-request-failed')) {
    return 'Network error during Google sign-in. Please check your connection and try again.';
  }
  if (
    raw.includes('auth/operation-not-allowed') ||
    raw.includes('auth/configuration-not-found')
  ) {
    return 'Google sign-in is not enabled on the Firebase project yet. Enable Google under Firebase Console → Authentication → Sign-in method.';
  }
  if (raw.startsWith('{') && raw.includes('operationType')) {
    return 'Signed in with Google, but syncing your cloud profile failed. Please reload and try again.';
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
  const { signInWithGoogle } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    setSubmitting(true);
    try {
      await signInWithGoogle();
      onSuccess();
    } catch (err) {
      setErrorMsg(getReadableAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const isSignUp = initialMode === 'signup';

  return (
    <div className="relative flex min-h-screen flex-col justify-center bg-[#08080A] px-4 py-20">
      {/* Cinematic Background Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/src/assets/images/cinema_ramayana_epic_1795949219318.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full scale-105 object-cover opacity-25 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08080A]/90 via-[#08080A]/75 to-[#08080A]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,9,20,0.12),transparent_60%)]" />
      </div>

      {/* Top Gate Header */}
      {isGate && (
        <header className="absolute inset-x-0 top-0 z-20 mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-12">
          <VeflixWordmark className="h-8 w-auto md:h-9" />
          {onSignLater && (
            <button
              type="button"
              onClick={onSignLater}
              className="cursor-pointer rounded-md border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/40 hover:text-white"
            >
              Sign in later
            </button>
          )}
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
            <span>Back to VoriFlix</span>
          </button>
        )}

        <p className="text-xs font-semibold text-[#E50914]">
          Fresh Entertainment. Anytime.
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-white">
          {isSignUp ? 'Join VoriFlix' : 'Sign In to VoriFlix'}
        </h1>
        <p className="mt-1.5 text-sm text-zinc-400">
          Sign in with your Google account to sync your watchlist, watched progress, and preferences across devices.
        </p>

        {errorMsg && (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs leading-relaxed text-red-200"
          >
            {errorMsg}
          </div>
        )}

        <div className="mt-7 space-y-3">
          <button
            type="button"
            onClick={() => void handleGoogleSignIn()}
            disabled={submitting}
            className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-lg bg-white px-5 py-3 text-sm font-bold text-zinc-950 shadow-lg transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.2 14.7 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12S6.6 21.8 12 21.8c6.9 0 9.5-4.8 9.5-7.3 0-.5-.1-.9-.1-1.3H12z"
              />
            </svg>
            <span>{submitting ? 'Signing in with Google...' : 'Continue with Google'}</span>
          </button>

          {onSignLater && (
            <button
              type="button"
              onClick={onSignLater}
              disabled={submitting}
              className="flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/35 hover:bg-white/10 hover:text-white disabled:opacity-60"
            >
              Sign in later · Continue as Guest
            </button>
          )}
        </div>

        <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-white/10 bg-[#08080A]/80 p-3.5 text-xs leading-relaxed text-zinc-400">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          <span>
            Instant one-click sign-in via Google Authentication. Your profile and saved watchlist stay private to your account.
          </span>
        </div>
      </div>
    </div>
  );
}
