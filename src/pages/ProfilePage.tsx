import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  LogOut,
  Play,
  Save,
  Trash2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { Movie } from '../data/movies';
import type { AppLanguage } from '../data/translations';

interface ProfilePageProps {
  movies: Movie[];
  language: AppLanguage;
  onLanguageChange: (lang: AppLanguage) => void;
  onPlay: (movie: Movie) => void;
  onDetails: (movie: Movie) => void;
  onNavigateAuth: () => void;
}

export function ProfilePage({
  movies,
  language,
  onLanguageChange,
  onPlay,
  onDetails,
  onNavigateAuth,
}: ProfilePageProps) {
  const {
    user,
    profile,
    watchlist,
    updateUserProfile,
    toggleWatchlist,
    toggleWatchedStatus,
    clearRecentHistory,
    signOutUser,
  } = useAuth();

  const [displayName, setDisplayName] = useState(
    profile?.displayName || user?.displayName || ''
  );
  const [bio, setBio] = useState(profile?.bio || '');
  const [preferredLanguage, setPreferredLanguage] = useState<AppLanguage>(
    profile?.preferredLanguage || language
  );
  const [autoplayPreview, setAutoplayPreview] = useState(
    profile?.autoplayPreview ?? true
  );
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName);
      setBio(profile.bio);
      setPreferredLanguage(profile.preferredLanguage);
      setAutoplayPreview(profile.autoplayPreview);
    } else if (user) {
      setDisplayName(user.displayName || user.email?.split('@')[0] || '');
    }
  }, [profile, user]);

  if (!user) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-xl flex-col items-center justify-center px-6 pt-28 text-center">
        <h1 className="font-display text-3xl font-extrabold text-white">
          Sign in to view your profile
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Manage your account details, streaming preferences, and cloud-synced watchlist.
        </p>
        <button
          type="button"
          onClick={onNavigateAuth}
          className="mt-6 cursor-pointer rounded-md bg-[#E50914] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#F40612]"
        >
          Sign In / Sign Up
        </button>
      </div>
    );
  }

  const savedMovies = movies.filter((m) => Boolean(watchlist[m.imdbId]));

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');
    setSaving(true);
    try {
      await updateUserProfile({
        displayName,
        bio,
        preferredLanguage,
        autoplayPreview,
      });
      onLanguageChange(preferredLanguage);
      setStatusMsg('Profile and preferences saved to your account.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save profile.');
    } finally {
      setSaving(false);
    }
  };

  const initials = (displayName || user.email || 'V')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto min-h-screen max-w-[1200px] px-6 pt-28 pb-20 md:px-12">
      {/* Profile Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt={displayName}
              referrerPolicy="no-referrer"
              className="h-16 w-16 rounded-xl border border-white/15 object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#E50914] font-display text-xl font-extrabold text-white">
              {initials}
            </div>
          )}

          <div>
            <h1 className="font-display text-2xl font-extrabold text-white md:text-3xl">
              {displayName || 'VoriFlix Member'}
            </h1>
            <p className="mt-0.5 text-sm text-zinc-400">{user.email}</p>
            <p className="mt-1 text-xs text-zinc-500">
              {user.emailVerified
                ? 'Verified Account · Cloud Sync Active'
                : 'Email Verification Pending · Using Local Watchlist'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void signOutUser()}
          className="inline-flex cursor-pointer items-center gap-2 self-start rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-red-500/40 hover:bg-red-500/15 hover:text-white sm:self-auto"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {statusMsg && (
        <div
          role="status"
          className="mt-6 flex items-center gap-2.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{statusMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="mt-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200"
        >
          {errorMsg}
        </div>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        {/* Edit Profile & Streaming Preferences */}
        <section className="rounded-xl border border-white/10 bg-[#121216] p-6">
          <h2 className="font-display text-lg font-bold text-white">
            Profile & Account Settings
          </h2>
          <p className="mt-1 text-xs text-zinc-400">
            Update your member details and playback defaults.
          </p>

          <form onSubmit={handleSaveProfile} className="mt-6 space-y-5">
            <div>
              <label htmlFor="profile-name" className="block text-xs font-medium text-zinc-300">
                Display Name
              </label>
              <input
                id="profile-name"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
                maxLength={80}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-sm text-white focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="profile-bio" className="block text-xs font-medium text-zinc-300">
                Cinema Bio
              </label>
              <textarea
                id="profile-bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                maxLength={300}
                placeholder="Favorite genres, directors, or films..."
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="profile-lang" className="block text-xs font-medium text-zinc-300">
                  Preferred Interface Language
                </label>
                <select
                  id="profile-lang"
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value as AppLanguage)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-sm text-white focus:border-[#E50914] focus:outline-none"
                >
                  <option value="en">English (EN)</option>
                  <option value="hi">हिन्दी (HI)</option>
                  <option value="es">Español (ES)</option>
                  <option value="ja">日本語 (JA)</option>
                </select>
              </div>

              <div className="flex items-end">
                <label className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-xs font-medium text-zinc-200">
                  <span>Auto-rotate Hero Spotlight</span>
                  <input
                    type="checkbox"
                    checked={autoplayPreview}
                    onChange={(e) => setAutoplayPreview(e.target.checked)}
                    className="h-4 w-4 accent-[#E50914]"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => {
                  clearRecentHistory();
                  setStatusMsg('Local watch history cleared.');
                }}
                className="cursor-pointer text-xs font-medium text-zinc-400 hover:text-white"
              >
                Clear Watch History
              </button>

              <button
                type="submit"
                disabled={saving || !user.emailVerified}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#E50914] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#F40612] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{saving ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          </form>
        </section>

        {/* Saved Watchlist Quick Manager */}
        <section className="rounded-xl border border-white/10 bg-[#121216] p-6">
          <h2 className="font-display text-lg font-bold text-white">
            Saved Watchlist ({savedMovies.length})
          </h2>
          <p className="mt-1 text-xs text-zinc-400">
            Quickly launch, mark watched, or remove saved films.
          </p>

          {savedMovies.length > 0 ? (
            <ul className="mt-5 divide-y divide-white/10">
              {savedMovies.map((movie) => {
                const entry = watchlist[movie.imdbId];
                return (
                  <li key={movie.imdbId} className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onDetails(movie)}
                        className="block truncate cursor-pointer text-left text-sm font-semibold text-white hover:text-[#E50914]"
                      >
                        {movie.title}
                      </button>
                      <p className="text-xs text-zinc-500">
                        {movie.year} · {movie.runtime} · {entry?.watched ? 'Watched' : 'Saved'}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onPlay(movie)}
                        aria-label={`Play ${movie.title}`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md bg-white text-black hover:bg-zinc-200"
                      >
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void toggleWatchedStatus(movie.imdbId)}
                        aria-label={`Toggle watched for ${movie.title}`}
                        className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border ${
                          entry?.watched
                            ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                            : 'border-white/15 bg-white/5 text-zinc-400 hover:text-white'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void toggleWatchlist(movie.imdbId)}
                        aria-label={`Remove ${movie.title}`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-white/5 text-zinc-400 hover:border-red-500/40 hover:text-red-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-6 rounded-lg border border-white/10 bg-[#08080A] p-5 text-center text-xs text-zinc-500">
              No movies saved to your watchlist yet.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
