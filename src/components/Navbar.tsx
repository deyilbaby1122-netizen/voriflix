import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Info, Play, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Movie } from '../data/movies';
import { LANGUAGES, type AppLanguage, type TranslationStrings } from '../data/translations';
import { MovieArtwork } from './MovieArtwork';

export type AppPage = 'home' | 'browse' | 'mylist' | 'profile' | 'signin' | 'signup' | 'details';

interface NavbarProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
  searchOpen: boolean;
  onToggleSearch: () => void;
  onCloseSearch: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  scrolled: boolean;
  movies: Movie[];
  onPlayMovie: (movie: Movie) => void;
  onDetailsMovie: (movie: Movie) => void;
  language: AppLanguage;
  onLanguageChange: (lang: AppLanguage) => void;
  t: TranslationStrings;
  isAuthenticated: boolean;
}

export function VeflixWordmark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 176 38"
      className={className}
      aria-label="VoriFlix"
      role="img"
    >
      <g fill="#E50914" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="27">
        <text x="6" y="30" transform="rotate(-3.5 6 30)">V</text>
        <text x="28" y="28.6" transform="rotate(-2.5 28 28.6)">O</text>
        <text x="53" y="27.6" transform="rotate(-1.5 53 27.6)">R</text>
        <text x="76" y="27" transform="rotate(-0.5 76 27)">I</text>
        <text x="89" y="27" transform="rotate(0.5 89 27)">F</text>
        <text x="110" y="27.6" transform="rotate(1.5 110 27.6)">L</text>
        <text x="130" y="28.6" transform="rotate(2.5 130 28.6)">I</text>
        <text x="144" y="30" transform="rotate(3.5 144 30)">X</text>
      </g>
    </svg>
  );
}

export function Navbar({
  activePage,
  onNavigate,
  searchOpen,
  onToggleSearch,
  onCloseSearch,
  searchQuery,
  onSearchChange,
  scrolled,
  movies,
  onPlayMovie,
  onDetailsMovie,
  language,
  onLanguageChange,
  t,
  isAuthenticated,
}: NavbarProps) {
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const langContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [langOpen, setLangOpen] = useState(false);

  const navItems: { id: AppPage; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'browse', label: t.nav.browse },
    { id: 'mylist', label: t.nav.myList },
    {
      id: isAuthenticated ? 'profile' : 'signin',
      label: isAuthenticated ? t.nav.profile : t.nav.signIn,
    },
  ];

  const currentLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const instantMatches = normalizedQuery
    ? movies.filter(
        (movie) =>
          movie.title.toLowerCase().includes(normalizedQuery) ||
          (movie.hindiTitle && movie.hindiTitle.toLowerCase().includes(normalizedQuery)) ||
          movie.director.toLowerCase().includes(normalizedQuery) ||
          movie.genre.toLowerCase().includes(normalizedQuery) ||
          movie.imdbId.toLowerCase().includes(normalizedQuery) ||
          (movie.languages &&
            movie.languages.some((lang) => lang.toLowerCase().includes(normalizedQuery))) ||
          movie.cast.some((actor) => actor.toLowerCase().includes(normalizedQuery))
      )
    : movies.slice(0, 5);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [searchQuery, searchOpen]);

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchOpen &&
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        onCloseSearch();
      }
      if (
        langOpen &&
        langContainerRef.current &&
        !langContainerRef.current.contains(event.target as Node)
      ) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [searchOpen, langOpen, onCloseSearch]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (instantMatches.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % instantMatches.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex(
        (prev) => (prev - 1 + instantMatches.length) % instantMatches.length
      );
    } else if (event.key === 'Enter' && instantMatches[highlightedIndex]) {
      event.preventDefault();
      onPlayMovie(instantMatches[highlightedIndex]);
      onCloseSearch();
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || searchOpen || activePage !== 'home'
          ? 'border-b border-white/10 bg-[#08080A]/94 shadow-2xl backdrop-blur-xl'
          : 'bg-gradient-to-b from-black/90 via-black/55 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 py-3.5 md:gap-8 md:px-12">
        {/* Zone 1: Curved Veflix wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-label="VoriFlix Home"
          className="cursor-pointer whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <VeflixWordmark className="h-7 w-auto md:h-8" />
          <span className="sr-only">VoriFlix</span>
        </button>

        {/* Zone 2: 4 concise single-line page navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive =
              activePage === item.id ||
              (item.id === 'signin' && activePage === 'signup');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative cursor-pointer py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  isActive ? 'text-white' : 'text-zinc-300/90 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="veflix-nav-underline"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#E50914]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector + Icon-only Search Button */}
        <div className="flex items-center justify-end gap-2.5 shrink-0">
          <div ref={langContainerRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setLangOpen((prev) => !prev);
                if (searchOpen) onCloseSearch();
              }}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              aria-label="Select language"
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-white/8 px-2.5 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 backdrop-blur-md transition-colors duration-150 hover:border-white/35 hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Globe className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />
              <span className="sm:hidden">{currentLang.shortLabel}</span>
              <span className="hidden sm:inline">
                {currentLang.code === 'hi' ? 'हिन्दी' : currentLang.label}
              </span>
              <ChevronDown
                className={`h-3 w-3 text-zinc-400 transition-transform duration-150 ${
                  langOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  role="listbox"
                  aria-label="Language options"
                  className="absolute top-11 right-0 z-50 w-44 overflow-hidden rounded-lg border border-white/15 bg-[#121216]/98 py-1 shadow-2xl backdrop-blur-xl"
                >
                  {LANGUAGES.map((lang) => {
                    const selected = lang.code === language;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          onLanguageChange(lang.code);
                          setLangOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
                          selected
                            ? 'bg-white/10 font-semibold text-white'
                            : 'text-zinc-300 hover:bg-white/6 hover:text-white'
                        }`}
                      >
                        <span>{lang.label}</span>
                        {selected && <Check className="h-3.5 w-3.5 text-[#E50914]" />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div ref={searchContainerRef} className="relative flex items-center justify-end">
            {searchOpen ? (
              <motion.div
                initial={{ opacity: 0, width: 120 }}
                animate={{ opacity: 1, width: 'min(220px, 46vw)' }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-9 items-center gap-2 rounded-md border border-white/25 bg-[#121216]/95 px-2.5 shadow-xl focus-within:border-[#E50914] focus-within:ring-1 focus-within:ring-[#E50914]/50"
              >
                <Search className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  role="combobox"
                  aria-expanded={searchOpen}
                  aria-controls="veflix-search-results"
                  aria-label="Search VoriFlix catalog"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder={t.search.placeholder}
                  className="w-full min-w-0 bg-transparent text-xs text-white placeholder-zinc-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (searchQuery) {
                      onSearchChange('');
                      inputRef.current?.focus();
                    } else {
                      onCloseSearch();
                    }
                  }}
                  aria-label={searchQuery ? 'Clear search text' : 'Close search'}
                  className="cursor-pointer rounded p-0.5 text-zinc-400 transition-colors hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setLangOpen(false);
                  onToggleSearch();
                }}
                aria-expanded={false}
                aria-label={t.search.button}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-white/8 text-zinc-200 shrink-0 backdrop-blur-md transition-colors duration-150 hover:border-white/35 hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <AnimatePresence>
              {searchOpen && (
                <motion.div
                  id="veflix-search-results"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-11 right-0 w-[min(390px,92vw)] overflow-hidden rounded-xl border border-white/15 bg-[#121216]/98 shadow-[0_24px_64px_rgba(0,0,0,0.92)] backdrop-blur-xl"
                >
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[11px] font-medium text-zinc-400">
                    <span>
                      {normalizedQuery
                        ? `${t.search.matchingTitles} (${instantMatches.length})`
                        : t.search.popularSearches}
                    </span>
                    <span className="hidden sm:inline font-mono text-zinc-500">
                      ↑↓ · Enter
                    </span>
                  </div>

                  {instantMatches.length > 0 ? (
                    <ul role="listbox" className="max-h-[340px] divide-y divide-white/5 overflow-y-auto no-scrollbar">
                      {instantMatches.map((movie, idx) => {
                        const isHighlighted = idx === highlightedIndex;
                        return (
                          <li
                            key={movie.imdbId}
                            role="option"
                            aria-selected={isHighlighted}
                            onMouseEnter={() => setHighlightedIndex(idx)}
                            className={`flex items-center gap-3 px-3.5 py-2.5 transition-colors ${
                              isHighlighted ? 'bg-white/10' : 'hover:bg-white/5'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                onPlayMovie(movie);
                                onCloseSearch();
                              }}
                              className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left focus-visible:outline-none"
                            >
                              <div className="relative aspect-video w-20 shrink-0 overflow-hidden rounded border border-white/10 bg-black">
                                <MovieArtwork movie={movie} variant="thumbnail" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="truncate font-display text-xs font-bold text-white">
                                  {movie.title}
                                </p>
                                <p className="mt-0.5 truncate text-[11px] text-zinc-400">
                                  {movie.year} · ★ {movie.rating} · {movie.runtime}
                                </p>
                              </div>
                            </button>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  onPlayMovie(movie);
                                  onCloseSearch();
                                }}
                                aria-label={`Play ${movie.title}`}
                                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105"
                              >
                                <Play className="ml-0.5 h-3 w-3 fill-current" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onDetailsMovie(movie);
                                  onCloseSearch();
                                }}
                                aria-label={`More info about ${movie.title}`}
                                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-zinc-200 transition-colors hover:border-white/40 hover:text-white"
                              >
                                <Info className="h-3 w-3" />
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <div className="px-4 py-6 text-center">
                      <p className="text-xs font-medium text-zinc-200">
                        {t.search.noResults}: “{searchQuery}”
                      </p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile navigation strip */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center gap-5 overflow-x-auto border-t border-white/10 px-6 py-2.5 no-scrollbar"
      >
        {navItems.map((item) => {
          const isActive =
            activePage === item.id ||
            (item.id === 'signin' && activePage === 'signup');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`cursor-pointer text-xs font-medium whitespace-nowrap shrink-0 ${
                isActive
                  ? 'text-white underline decoration-[#E50914] decoration-2 underline-offset-4'
                  : 'text-zinc-400'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
