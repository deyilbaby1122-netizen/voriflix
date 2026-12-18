import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HeroBanner } from './components/HeroBanner';
import { MovieCard } from './components/MovieCard';
import { Navbar, VeflixWordmark, type AppPage } from './components/Navbar';
import { TheaterPlayerModal } from './components/TheaterPlayerModal';
import { AuthProvider, useAuth, type WatchlistEntry } from './context/AuthContext';
import { MOVIES, type GenreCategory, type Movie } from './data/movies';
import { TRANSLATIONS, type AppLanguage } from './data/translations';
import { useSeo } from './hooks/useSeo';
import { AuthPage } from './pages/AuthPage';
import { BrowsePage } from './pages/BrowsePage';
import { MovieDetailsPage } from './pages/MovieDetailsPage';
import { MyListPage } from './pages/MyListPage';
import { ProfilePage } from './pages/ProfilePage';

const LANG_STORAGE_KEY = 'veflix_lang_v1';

interface MovieRowProps {
  id?: string;
  title: string;
  movies: Movie[];
  onPlay: (movie: Movie) => void;
  onDetails: (movie: Movie) => void;
  watchlist: Record<string, WatchlistEntry>;
  onToggleSave: (imdbId: string) => void;
  numbered?: boolean;
  recentIds?: string[];
  language?: AppLanguage;
}

function MovieRow({
  id,
  title,
  movies,
  onPlay,
  onDetails,
  watchlist,
  onToggleSave,
  numbered = false,
  recentIds = [],
  language = 'en',
}: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scrollRow = (direction: 'left' | 'right') => {
    if (!rowRef.current) return;
    const distance = direction === 'left' ? -660 : 660;
    rowRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  if (movies.length === 0) return null;

  return (
    <section id={id} aria-label={title} className="group/row relative scroll-mt-24">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="font-display text-lg font-bold tracking-tight text-white md:text-xl">
          {title}
        </h2>
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => scrollRow('left')}
          aria-label={`Scroll ${title} left`}
          className="absolute top-0 bottom-10 -left-3 z-30 hidden w-11 cursor-pointer items-center justify-center rounded-lg bg-black/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/row:opacity-100 hover:bg-black/90 md:flex focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-white"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <div
          ref={rowRef}
          className="flex gap-4 overflow-x-auto py-2 no-scrollbar scroll-smooth"
        >
          {movies.map((movie, idx) => {
            const entry = watchlist[movie.imdbId];
            const recentIndex = recentIds.indexOf(movie.imdbId);
            const progressPercent =
              entry?.progressPercent && entry.progressPercent > 0
                ? entry.progressPercent
                : recentIndex >= 0
                ? Math.max(18, 72 - recentIndex * 18)
                : undefined;

            return (
              <MovieCard
                key={`${title}-${movie.imdbId}`}
                movie={movie}
                compact
                language={language}
                rank={numbered ? idx + 1 : undefined}
                progressPercent={progressPercent}
                isWatched={Boolean(entry?.watched)}
                onPlay={onPlay}
                onDetails={onDetails}
                isSaved={Boolean(entry)}
                onToggleSave={onToggleSave}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollRow('right')}
          aria-label={`Scroll ${title} right`}
          className="absolute top-0 bottom-10 -right-3 z-30 hidden w-11 cursor-pointer items-center justify-center rounded-lg bg-black/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/row:opacity-100 hover:bg-black/90 md:flex focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-white"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
}

function VeflixAppContent() {
  const {
    user,
    profile,
    watchlist,
    watchlistIds,
    recentIds,
    toggleWatchlist,
    toggleWatchedStatus,
    recordWatchActivity,
  } = useAuth();

  const featuredMovies = useMemo(
    () => MOVIES.filter((movie) => movie.featured),
    []
  );

  const initialUrlParams = useMemo(() => {
    try {
      return new URLSearchParams(window.location.search);
    } catch {
      return new URLSearchParams();
    }
  }, []);

  const [activePage, setActivePage] = useState<AppPage>(() => {
    const movieId = initialUrlParams.get('movie');
    if (movieId && MOVIES.some((m) => m.imdbId === movieId)) return 'details';
    if (initialUrlParams.has('browse')) return 'browse';
    if (initialUrlParams.get('page') === 'mylist') return 'mylist';
    return 'home';
  });

  const [browseCategory, setBrowseCategory] = useState<'All' | GenreCategory>(() => {
    const raw = initialUrlParams.get('browse');
    const valid: ('All' | GenreCategory)[] = [
      'All',
      'Action',
      'Comedy',
      'Drama',
      'Horror',
      'Sci-Fi',
      'Fantasy',
      'Documentary',
    ];
    return raw && valid.includes(raw as 'All' | GenreCategory)
      ? (raw as 'All' | GenreCategory)
      : 'All';
  });

  const [selectedDetailMovie, setSelectedDetailMovie] = useState<Movie>(() => {
    const movieId = initialUrlParams.get('movie');
    return MOVIES.find((m) => m.imdbId === movieId) ?? MOVIES[0];
  });
  const [heroMovie, setHeroMovie] = useState<Movie>(featuredMovies[0] ?? MOVIES[0]);
  const [heroAutoplayPaused, setHeroAutoplayPaused] = useState(false);

  const [searchOpen, setSearchOpen] = useState(() => Boolean(initialUrlParams.get('q')));
  const [searchQuery, setSearchQuery] = useState(() => initialUrlParams.get('q') ?? '');
  const [scrolled, setScrolled] = useState(false);
  const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);
  const [playingEpisode, setPlayingEpisode] = useState<
    { season?: number; episode?: number } | undefined
  >(undefined);

  const [language, setLanguage] = useState<AppLanguage>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY) as AppLanguage | null;
      return saved && saved in TRANSLATIONS ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    if (profile?.preferredLanguage) {
      setLanguage(profile.preferredLanguage);
    }
  }, [profile?.preferredLanguage]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  const t = TRANSLATIONS[language];

  useSeo({
    activePage,
    browseCategory,
    selectedMovie: selectedDetailMovie,
    movies: MOVIES,
    language,
  });

  useEffect(() => {
    try {
      const nextUrl = new URL(window.location.href);
      nextUrl.search = '';
      if (activePage === 'details') {
        nextUrl.searchParams.set('movie', selectedDetailMovie.imdbId);
      } else if (activePage === 'browse') {
        nextUrl.searchParams.set('browse', browseCategory);
      } else if (activePage === 'mylist') {
        nextUrl.searchParams.set('page', 'mylist');
      }
      window.history.replaceState(null, '', nextUrl.pathname + nextUrl.search);
    } catch {
      // Ignore history API restrictions
    }
  }, [activePage, browseCategory, selectedDetailMovie.imdbId]);

  useEffect(() => {
    const autoplayEnabled = profile?.autoplayPreview ?? true;
    if (
      activePage !== 'home' ||
      !autoplayEnabled ||
      heroAutoplayPaused ||
      playingMovie ||
      searchOpen ||
      featuredMovies.length <= 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setHeroMovie((prev) => {
        const idx = featuredMovies.findIndex((m) => m.imdbId === prev.imdbId);
        return featuredMovies[(idx + 1) % featuredMovies.length];
      });
    }, 8000);

    return () => window.clearInterval(timer);
  }, [
    activePage,
    profile?.autoplayPreview,
    heroAutoplayPaused,
    playingMovie,
    searchOpen,
    featuredMovies,
  ]);

  useEffect(() => {
    document.body.style.overflow = playingMovie ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [playingMovie]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (playingMovie) {
          setPlayingMovie(null);
        } else if (searchOpen) {
          setSearchOpen(false);
          setSearchQuery('');
        }
      } else if (
        ((event.key === 'k' && (event.metaKey || event.ctrlKey)) ||
          (event.key === '/' &&
            !playingMovie &&
            document.activeElement?.tagName !== 'INPUT' &&
            document.activeElement?.tagName !== 'TEXTAREA'))
      ) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [playingMovie, searchOpen]);

  const navigateTo = (page: AppPage) => {
    setActivePage(page);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDetails = (movie: Movie) => {
    setSelectedDetailMovie(movie);
    navigateTo('details');
  };

  const handlePlayMovie = (movie: Movie, season?: number, episode?: number) => {
    setPlayingEpisode(
      typeof season === 'number' || typeof episode === 'number'
        ? { season, episode }
        : undefined
    );
    setPlayingMovie(movie);
    void recordWatchActivity(movie.imdbId);
  };

  const handleToggleSave = (imdbId: string) => {
    void toggleWatchlist(imdbId);
  };

  const trendingMovies = useMemo(
    () => MOVIES.filter((m) => m.shelves.includes('trending')),
    []
  );

  const top10Movies = useMemo(() => {
    const worldwideTop10Ids = [
      'tt21357150', // Avengers: Doomsday
      'tt33764258', // The Odyssey
      'tt22084616', // Spider-Man: Brand New Day
      'tt34384661', // Godzilla Minus Zero
      'tt27988879', // Ramayana: Part 1
      'tt9419884',  // Doctor Strange in the Multiverse of Madness
      'tt27369017', // Hope
      'tt2056785',  // Wildwood
      'tt41087705', // He-Man and the Masters of the Universe
      'tt23790696', // The Raja Saab
    ];
    return worldwideTop10Ids
      .map((id) => MOVIES.find((m) => m.imdbId === id))
      .filter((m): m is Movie => Boolean(m));
  }, []);

  const newReleaseMovies = useMemo(
    () => MOVIES.filter((m) => m.shelves.includes('new')),
    []
  );

  const continueWatchingMovies = useMemo(() => {
    const watched = recentIds
      .map((id) => MOVIES.find((m) => m.imdbId === id))
      .filter((m): m is Movie => Boolean(m));
    if (watched.length > 0) return watched;
    return MOVIES.filter((m) => m.shelves.includes('continue'));
  }, [recentIds]);

  const actionMovies = useMemo(
    () => MOVIES.filter((m) => m.tags.includes('Action')),
    []
  );

  const comedyMovies = useMemo(
    () => MOVIES.filter((m) => m.tags.includes('Comedy')),
    []
  );

  const dramaMovies = useMemo(
    () => MOVIES.filter((m) => m.tags.includes('Drama')),
    []
  );

  const horrorMovies = useMemo(
    () => MOVIES.filter((m) => m.tags.includes('Horror')),
    []
  );

  return (
    <div className="min-h-screen bg-[#08080A] text-zinc-100">
      <Navbar
        activePage={activePage}
        onNavigate={(page) => {
          if (page === 'browse') setBrowseCategory('All');
          navigateTo(page);
        }}
        searchOpen={searchOpen}
        onToggleSearch={() => setSearchOpen((prev) => !prev)}
        onCloseSearch={() => {
          setSearchOpen(false);
          setSearchQuery('');
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        scrolled={scrolled}
        movies={MOVIES}
        onPlayMovie={handlePlayMovie}
        onDetailsMovie={handleOpenDetails}
        language={language}
        onLanguageChange={setLanguage}
        t={t}
        isAuthenticated={Boolean(user)}
      />

      <main>
        {activePage === 'home' && (
          <>
            <HeroBanner
              movie={heroMovie}
              featuredList={featuredMovies}
              onSelectFeatured={setHeroMovie}
              onPlay={handlePlayMovie}
              onDetails={handleOpenDetails}
              isSaved={watchlistIds.includes(heroMovie.imdbId)}
              onToggleSave={handleToggleSave}
              onPauseAutoplay={setHeroAutoplayPaused}
              t={t}
              language={language}
            />

            <div className="relative z-20 mx-auto -mt-14 max-w-[1440px] space-y-10 px-6 pb-20 md:px-12">
              <MovieRow
                id="trending-row"
                title={t.sections.trending}
                movies={trendingMovies}
                language={language}
                onPlay={handlePlayMovie}
                onDetails={handleOpenDetails}
                watchlist={watchlist}
                onToggleSave={handleToggleSave}
              />

              <MovieRow
                id="top-10-row"
                title={t.sections.top10}
                movies={top10Movies}
                numbered
                language={language}
                onPlay={handlePlayMovie}
                onDetails={handleOpenDetails}
                watchlist={watchlist}
                onToggleSave={handleToggleSave}
              />

              <MovieRow
                id="continue-row"
                title={t.sections.continueWatching}
                movies={continueWatchingMovies}
                recentIds={recentIds}
                language={language}
                onPlay={handlePlayMovie}
                onDetails={handleOpenDetails}
                watchlist={watchlist}
                onToggleSave={handleToggleSave}
              />

              <MovieRow
                id="new-releases-row"
                title={t.sections.newReleases}
                movies={newReleaseMovies}
                language={language}
                onPlay={handlePlayMovie}
                onDetails={handleOpenDetails}
                watchlist={watchlist}
                onToggleSave={handleToggleSave}
              />

              <MovieRow
                id="action-row"
                title="Action & Thrillers"
                movies={actionMovies}
                language={language}
                onPlay={handlePlayMovie}
                onDetails={handleOpenDetails}
                watchlist={watchlist}
                onToggleSave={handleToggleSave}
              />

              <MovieRow
                id="drama-row"
                title="Epics & Drama"
                movies={dramaMovies}
                language={language}
                onPlay={handlePlayMovie}
                onDetails={handleOpenDetails}
                watchlist={watchlist}
                onToggleSave={handleToggleSave}
              />

              <MovieRow
                id="comedy-row"
                title="Comedy & Satire"
                movies={comedyMovies}
                language={language}
                onPlay={handlePlayMovie}
                onDetails={handleOpenDetails}
                watchlist={watchlist}
                onToggleSave={handleToggleSave}
              />

              <MovieRow
                id="horror-row"
                title="Horror & Supernatural"
                movies={horrorMovies}
                language={language}
                onPlay={handlePlayMovie}
                onDetails={handleOpenDetails}
                watchlist={watchlist}
                onToggleSave={handleToggleSave}
              />
            </div>
          </>
        )}

        {activePage === 'browse' && (
          <BrowsePage
            key={browseCategory}
            movies={MOVIES}
            watchlistIds={watchlistIds}
            language={language}
            onPlay={handlePlayMovie}
            onDetails={handleOpenDetails}
            onToggleSave={handleToggleSave}
            initialCategory={browseCategory}
          />
        )}

        {activePage === 'mylist' && (
          <MyListPage
            movies={MOVIES}
            watchlist={watchlist}
            onPlay={handlePlayMovie}
            onDetails={handleOpenDetails}
            onRemove={handleToggleSave}
            onToggleWatched={(id) => void toggleWatchedStatus(id)}
            onBrowseMovies={() => {
              setBrowseCategory('All');
              navigateTo('browse');
            }}
          />
        )}

        {activePage === 'details' && (
          <MovieDetailsPage
            movie={selectedDetailMovie}
            allMovies={MOVIES}
            language={language}
            isSaved={watchlistIds.includes(selectedDetailMovie.imdbId)}
            isWatched={Boolean(watchlist[selectedDetailMovie.imdbId]?.watched)}
            watchlistIds={watchlistIds}
            onPlay={handlePlayMovie}
            onSelectMovie={handleOpenDetails}
            onToggleSave={handleToggleSave}
            onToggleWatched={(id) => void toggleWatchedStatus(id)}
            onBack={() => navigateTo('home')}
          />
        )}

        {(activePage === 'signin' || activePage === 'signup') && (
          <AuthPage
            key={activePage}
            initialMode={activePage}
            onSuccess={() => navigateTo('home')}
            onBackHome={() => navigateTo('home')}
            onSignLater={() => navigateTo('home')}
          />
        )}

        {activePage === 'profile' && (
          <ProfilePage
            movies={MOVIES}
            language={language}
            onLanguageChange={setLanguage}
            onPlay={handlePlayMovie}
            onDetails={handleOpenDetails}
            onNavigateAuth={() => navigateTo('signin')}
          />
        )}
      </main>

      {/* Editorial Netflix-style Footer */}
      <footer className="border-t border-white/10 bg-[#08080A] px-6 py-12 md:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <VeflixWordmark className="h-6 w-auto" />
            <p className="mt-3 text-xs leading-relaxed text-zinc-500">
              VoriFlix — Fresh Entertainment. Anytime. Stream curated movies, blockbusters, and genres in widescreen HD theater presentation.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold text-zinc-300">Explore</h2>
            <ul className="mt-3 space-y-2 text-xs text-zinc-500">
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="cursor-pointer hover:text-white"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setBrowseCategory('All');
                    navigateTo('browse');
                  }}
                  className="cursor-pointer hover:text-white"
                >
                  Browse Movies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('mylist')}
                  className="cursor-pointer hover:text-white"
                >
                  My List ({watchlistIds.length})
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold text-zinc-300">Genres</h2>
            <ul className="mt-3 space-y-2 text-xs text-zinc-500">
              {(['Action', 'Comedy', 'Drama', 'Horror'] as GenreCategory[]).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => {
                      setBrowseCategory(cat);
                      navigateTo('browse');
                    }}
                    className="cursor-pointer hover:text-white"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold text-zinc-300">Account</h2>
            <ul className="mt-3 space-y-2 text-xs text-zinc-500">
              {user ? (
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('profile')}
                    className="cursor-pointer hover:text-white"
                  >
                    User Profile & Settings
                  </button>
                </li>
              ) : (
                <>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigateTo('signin')}
                      className="cursor-pointer hover:text-white"
                    >
                      Sign In
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigateTo('signup')}
                      className="cursor-pointer hover:text-white"
                    >
                      Sign Up
                    </button>
                  </li>
                </>
              )}
              <li>
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="cursor-pointer hover:text-white"
                >
                  Search Catalog
                </button>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {playingMovie && (
          <TheaterPlayerModal
            key={`player-${playingMovie.imdbId}`}
            movie={playingMovie}
            allMovies={MOVIES}
            initialSeason={playingEpisode?.season}
            initialEpisode={playingEpisode?.episode}
            onSwitchMovie={(nextMovie) => handlePlayMovie(nextMovie)}
            onClose={() => {
              setPlayingMovie(null);
              setPlayingEpisode(undefined);
            }}
            isSaved={watchlistIds.includes(playingMovie.imdbId)}
            onToggleSave={handleToggleSave}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <VeflixAppContent />
      </AuthProvider>
    </ErrorBoundary>
  );
}
