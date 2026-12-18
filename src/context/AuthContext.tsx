import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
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

interface AuthContextValue {
  user: User | null;
  loadingAuth: boolean;
  profile: UserProfileData | null;
  watchlist: Record<string, WatchlistEntry>;
  watchlistIds: string[];
  recentIds: string[];
  signInWithGoogle: () => Promise<void>;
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
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [localWatchlist, setLocalWatchlist] = useState<Record<string, WatchlistEntry>>(
    loadLocalWatchlist
  );
  const [remoteWatchlist, setRemoteWatchlist] = useState<Record<string, WatchlistEntry>>({});
  const ensuredUidRef = useRef<string | null>(null);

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
    if (ensuredUidRef.current === firebaseUser.uid) return;

    const userPath = `users/${firebaseUser.uid}`;
    const userRef = doc(db, 'users', firebaseUser.uid);

    try {
      const snap = await getDoc(userRef);
      if (!snap.exists()) {
        const cleanName = (
          firebaseUser.displayName?.trim() ||
          firebaseUser.email?.split('@')[0]?.trim() ||
          'VoriFlix Member'
        ).slice(0, 80);
        const rawEmail = firebaseUser.email?.trim() || 'member@voriflix.app';
        const cleanEmail = (rawEmail.length >= 3 ? rawEmail : 'member@voriflix.app').slice(0, 254);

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
      ensuredUidRef.current = firebaseUser.uid;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, userPath);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoadingAuth(false);
      if (firebaseUser && firebaseUser.emailVerified) {
        void ensureUserProfile(firebaseUser).catch((err) => {
          console.error('Failed to initialize user profile:', err);
        });
      } else {
        ensuredUidRef.current = null;
        setProfile(null);
        setRemoteWatchlist({});
      }
    });
    return () => unsubscribe();
  }, [ensureUserProfile]);

  // Listen to verified user's Firestore profile & watchlist once auth is ready
  useEffect(() => {
    if (loadingAuth || !user || !user.emailVerified) return;

    const uid = user.uid;
    const profilePath = `users/${uid}`;
    const unsubProfile = onSnapshot(
      doc(db, 'users', uid),
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          setProfile({
            uid: String(data.uid || uid),
            displayName: String(data.displayName || user.displayName || 'VoriFlix Member'),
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

    const watchlistPath = `users/${uid}/watchlist`;
    const watchlistQuery = query(
      collection(db, 'users', uid, 'watchlist'),
      where('uid', '==', uid),
      limit(100)
    );
    const unsubWatchlist = onSnapshot(
      watchlistQuery,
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
  }, [loadingAuth, user]);

  const signInWithGoogle = async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    if (cred.user.emailVerified) {
      await ensureUserProfile(cred.user);
    }
  };

  const signOutUser = async () => {
    await signOut(auth);
    ensuredUidRef.current = null;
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
      throw new Error('Please sign in with Google before updating your cloud profile.');
    }

    const sanitizedName = updates.displayName.trim().slice(0, 80);
    if (!sanitizedName) {
      throw new Error('Display name is required.');
    }
    const sanitizedBio = updates.bio.trim().slice(0, 300);

    const path = `users/${user.uid}`;
    const userRef = doc(db, 'users', user.uid);

    try {
      await ensureUserProfile(user);
      await updateProfile(user, { displayName: sanitizedName });
      await updateDoc(userRef, {
        displayName: sanitizedName,
        email: (user.email || 'member@voriflix.app').slice(0, 254),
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
