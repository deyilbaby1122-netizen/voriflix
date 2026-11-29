import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  createUserWithEmailAndPassword,
  FacebookAuthProvider,
  GithubAuthProvider,
  OAuthProvider,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  TwitterAuthProvider,
  updateProfile,
  type AuthProvider as FirebaseAuthProvider,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import type { AppLanguage } from '../data/translations';

export interface UserProfileData {
  uid: string;
  displayName: string;
  email: string;
  bio: string;
  preferredLanguage: AppLanguage;
  autoplayPreview: boolean;
}

export interface WatchlistEntry {
  imdbId: string;
  watched: boolean;
  progressPercent: number;
}

export type SocialProviderId =
  | 'google'
  | 'facebook'
  | 'discord'
  | 'github'
  | 'twitter';

interface AuthContextValue {
  user: User | null;
  loadingAuth: boolean;
  profile: UserProfileData | null;
  watchlist: Record<string, WatchlistEntry>;
  watchlistIds: string[];
  recentIds: string[];
  signInWithGoogle: () => Promise<void>;
  signInWithProvider: (providerId: SocialProviderId) => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (name: string, email: string, password: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  refreshUserSession: () => Promise<boolean>;
  signOutUser: () => Promise<void>;
  updateUserProfile: (updates: {
    displayName: string;
    bio: string;
    preferredLanguage: AppLanguage;
    autoplayPreview: boolean;
  }) => Promise<void>;
  toggleWatchlist: (imdbId: string) => Promise<void>;
  toggleWatchedStatus: (imdbId: string) => Promise<void>;
  recordWatchActivity: (imdbId: string) => Promise<void>;
  clearRecentHistory: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const LOCAL_WATCHLIST_KEY = 'veflix_watchlist_map_v2';
const LOCAL_RECENT_KEY = 'veflix_recent_v1';

function loadLocalWatchlist(): Record<string, WatchlistEntry> {
  try {
    const raw = localStorage.getItem(LOCAL_WATCHLIST_KEY);
    if (raw) return JSON.parse(raw) as Record<string, WatchlistEntry>;
    // Migrate legacy string[] list if present
    const legacy = localStorage.getItem('veflix_my_list_v1');
    if (legacy) {
      const ids = JSON.parse(legacy) as string[];
      const map: Record<string, WatchlistEntry> = {};
      for (const id of ids) {
        map[id] = { imdbId: id, watched: false, progressPercent: 0 };
      }
      return map;
    }
    return {};
  } catch {
    return {};
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [, setSessionRevision] = useState(0);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [localWatchlist, setLocalWatchlist] = useState<Record<string, WatchlistEntry>>(
    loadLocalWatchlist
  );
  const [remoteWatchlist, setRemoteWatchlist] = useState<Record<string, WatchlistEntry>>({});

  const [recentIds, setRecentIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_RECENT_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_WATCHLIST_KEY, JSON.stringify(localWatchlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [localWatchlist]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_RECENT_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentIds]);

  const ensureUserProfile = useCallback(async (firebaseUser: User) => {
    if (!firebaseUser.emailVerified) return;

    const userPath = `users/${firebaseUser.uid}`;
    const userRef = doc(db, 'users', firebaseUser.uid);

    try {
      const snap = await getDoc(userRef);
      if (!snap.exists()) {
        const cleanName = (firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'VeloraStream Member').slice(0, 80);
        const cleanEmail = (firebaseUser.email || 'member@velorastream.app').slice(0, 254);

        const initialDoc = {
          uid: firebaseUser.uid,
          displayName: cleanName,
          email: cleanEmail,
          bio: 'Sci-Fi, Epic Fantasy & Cinema Enthusiast',
          preferredLanguage: 'en' as AppLanguage,
          autoplayPreview: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };

        await setDoc(userRef, initialDoc);
        setProfile({
          uid: firebaseUser.uid,
          displayName: cleanName,
          email: cleanEmail,
          bio: initialDoc.bio,
          preferredLanguage: 'en',
          autoplayPreview: true,
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, userPath);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoadingAuth(false);
      if (firebaseUser && firebaseUser.emailVerified) {
        void ensureUserProfile(firebaseUser);
      } else {
        setProfile(null);
        setRemoteWatchlist({});
      }
    });
    return () => unsubscribe();
  }, [ensureUserProfile]);

  // Listen to verified user's Firestore profile & watchlist
  useEffect(() => {
    if (!user || !user.emailVerified) return;

    const profilePath = `users/${user.uid}`;
    const unsubProfile = onSnapshot(
      doc(db, 'users', user.uid),
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          setProfile({
            uid: String(data.uid || user.uid),
            displayName: String(data.displayName || user.displayName || 'VeloraStream Member'),
            email: String(data.email || user.email || ''),
            bio: String(data.bio || ''),
            preferredLanguage: (['en', 'hi', 'es', 'ja'].includes(data.preferredLanguage)
              ? data.preferredLanguage
              : 'en') as AppLanguage,
            autoplayPreview: Boolean(data.autoplayPreview ?? true),
          });
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, profilePath);
      }
    );

    const watchlistPath = `users/${user.uid}/watchlist`;
    const unsubWatchlist = onSnapshot(
      collection(db, 'users', user.uid, 'watchlist'),
      (snapshot) => {
        const next: Record<string, WatchlistEntry> = {};
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          next[docSnap.id] = {
            imdbId: String(data.imdbId || docSnap.id),
            watched: Boolean(data.watched),
            progressPercent: Number(data.progressPercent || 0),
          };
        });
        setRemoteWatchlist(next);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, watchlistPath);
      }
    );

    return () => {
      unsubProfile();
      unsubWatchlist();
    };
  }, [user]);

  const signInWithGoogle = async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    if (cred.user.emailVerified) {
      await ensureUserProfile(cred.user);
    }
  };

  const signInWithProvider = async (providerId: SocialProviderId) => {
    let provider: FirebaseAuthProvider;
    switch (providerId) {
      case 'google':
        provider = googleProvider;
        break;
      case 'facebook':
        provider = new FacebookAuthProvider();
        break;
      case 'github':
        provider = new GithubAuthProvider();
        break;
      case 'twitter':
        provider = new TwitterAuthProvider();
        break;
      case 'discord': {
        const discordProvider = new OAuthProvider('oidc.discord');
        discordProvider.addScope('identify');
        discordProvider.addScope('email');
        provider = discordProvider;
        break;
      }
    }
    const cred = await signInWithPopup(auth, provider);
    if (cred.user.emailVerified) {
      await ensureUserProfile(cred.user);
    }
  };

  const signInWithEmail = async (email: string, password: string) => {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    if (cred.user.emailVerified) {
      await ensureUserProfile(cred.user);
    }
  };

  const signUpWithEmail = async (name: string, email: string, password: string) => {
    const trimmedName = name.trim().slice(0, 80);
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    if (trimmedName) {
      await updateProfile(cred.user, { displayName: trimmedName });
    }
    await sendEmailVerification(cred.user);
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  };

  const resendVerificationEmail = async () => {
    if (auth.currentUser) {
      await sendEmailVerification(auth.currentUser);
    }
  };

  const refreshUserSession = async (): Promise<boolean> => {
    if (!auth.currentUser) return false;
    await reload(auth.currentUser);
    const refreshed = auth.currentUser;
    if (refreshed.emailVerified) {
      await refreshed.getIdToken(true);
      setUser(refreshed);
      setSessionRevision((n) => n + 1);
      await ensureUserProfile(refreshed);
      return true;
    }
    setUser(refreshed);
    setSessionRevision((n) => n + 1);
    return false;
  };

  const signOutUser = async () => {
    await signOut(auth);
    setProfile(null);
    setRemoteWatchlist({});
  };

  const updateUserProfile = async (updates: {
    displayName: string;
    bio: string;
    preferredLanguage: AppLanguage;
    autoplayPreview: boolean;
  }) => {
    if (!user || !user.emailVerified) {
      throw new Error('Please verify your email address before updating your cloud profile.');
    }

    const sanitizedName = updates.displayName.trim().slice(0, 80);
    if (!sanitizedName) {
      throw new Error('Display name is required.');
    }
    const sanitizedBio = updates.bio.trim().slice(0, 300);

    const path = `users/${user.uid}`;
    const userRef = doc(db, 'users', user.uid);

    try {
      await updateProfile(user, { displayName: sanitizedName });
      await updateDoc(userRef, {
        displayName: sanitizedName,
        email: (user.email || 'member@velorastream.app').slice(0, 254),
        bio: sanitizedBio,
        preferredLanguage: updates.preferredLanguage,
        autoplayPreview: updates.autoplayPreview,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const activeWatchlist =
    user && user.emailVerified ? remoteWatchlist : localWatchlist;

  const toggleWatchlist = async (imdbId: string) => {
    const existingEntry = activeWatchlist[imdbId];

    if (user && user.emailVerified) {
      const itemPath = `users/${user.uid}/watchlist/${imdbId}`;
      const itemRef = doc(db, 'users', user.uid, 'watchlist', imdbId);
      try {
        await ensureUserProfile(user);
        if (existingEntry) {
          await deleteDoc(itemRef);
        } else {
          await setDoc(itemRef, {
            uid: user.uid,
            imdbId,
            watched: false,
            progressPercent: 0,
            addedAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, itemPath);
      }
      return;
    }

    setLocalWatchlist((prev) => {
      const next = { ...prev };
      if (next[imdbId]) {
        delete next[imdbId];
      } else {
        next[imdbId] = { imdbId, watched: false, progressPercent: 0 };
      }
      return next;
    });
  };

  const toggleWatchedStatus = async (imdbId: string) => {
    const existingEntry = activeWatchlist[imdbId];
    const nextWatched = existingEntry ? !existingEntry.watched : true;
    const nextProgress = nextWatched ? 100 : 0;

    if (user && user.emailVerified) {
      const itemPath = `users/${user.uid}/watchlist/${imdbId}`;
      const itemRef = doc(db, 'users', user.uid, 'watchlist', imdbId);
      try {
        await ensureUserProfile(user);
        if (existingEntry) {
          await updateDoc(itemRef, {
            watched: nextWatched,
            progressPercent: nextProgress,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(itemRef, {
            uid: user.uid,
            imdbId,
            watched: nextWatched,
            progressPercent: nextProgress,
            addedAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, itemPath);
      }
      return;
    }

    setLocalWatchlist((prev) => ({
      ...prev,
      [imdbId]: {
        imdbId,
        watched: nextWatched,
        progressPercent: nextProgress,
      },
    }));
  };

  const recordWatchActivity = async (imdbId: string) => {
    setRecentIds((prev) => [imdbId, ...prev.filter((id) => id !== imdbId)].slice(0, 6));

    if (user && user.emailVerified && activeWatchlist[imdbId]) {
      const itemPath = `users/${user.uid}/watchlist/${imdbId}`;
      const itemRef = doc(db, 'users', user.uid, 'watchlist', imdbId);
      try {
        await updateDoc(itemRef, {
          progressPercent: Math.max(activeWatchlist[imdbId].progressPercent, 35),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, itemPath);
      }
    }
  };

  const clearRecentHistory = () => {
    setRecentIds([]);
  };

  const watchlistIds = useMemo(() => Object.keys(activeWatchlist), [activeWatchlist]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loadingAuth,
        profile,
        watchlist: activeWatchlist,
        watchlistIds,
        recentIds,
        signInWithGoogle,
        signInWithProvider,
        signInWithEmail,
        signUpWithEmail,
        resetPassword,
        resendVerificationEmail,
        refreshUserSession,
        signOutUser,
        updateUserProfile,
        toggleWatchlist,
        toggleWatchedStatus,
        recordWatchActivity,
        clearRecentHistory,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
