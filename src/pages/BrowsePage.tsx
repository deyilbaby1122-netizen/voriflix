import { useMemo, useState } from 'react';
import { Film, Search, X } from 'lucide-react';
import { MovieCard } from '../components/MovieCard';
import type { GenreCategory, Movie } from '../data/movies';
import type { AppLanguage } from '../data/translations';

type BrowseCategory = 'All' | GenreCategory;
type SortOption = 'featured' | 'rating' | 'newest' | 'title';

const CATEGORIES: BrowseCategory[] = [
  'All',
  'Action',
  'Comedy',
  'Drama',
  'Horror',
  'Sci-Fi',
  'Fantasy',
  'Documentary',
];

interface BrowsePageProps {
  movies: Movie[];
  watchlistIds: string[];
  onPlay: (movie: Movie) => void;
  onDetails: (movie: Movie) => void;
  onToggleSave: (imdbId: string) => void;
  initialCategory?: BrowseCategory;
  initialQuery?: string;
  language?: AppLanguage;
}

export function BrowsePage({
  movies,
  watchlistIds,
  onPlay,
  onDetails,
  onToggleSave,
  initialCategory = 'All',
  initialQuery = '',
  language = 'en',
}: BrowsePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<BrowseCategory>(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = movies.filter((movie) => {
      if (selectedCategory !== 'All' && !movie.tags.includes(selectedCategory)) {
        return false;
      }
      if (!q) return true;
      return (
        movie.title.toLowerCase().includes(q) ||
        (movie.hindiTitle && movie.hindiTitle.toLowerCase().includes(q)) ||
        movie.director.toLowerCase().includes(q) ||
        movie.genre.toLowerCase().includes(q) ||
        movie.imdbId.toLowerCase().includes(q) ||
        (movie.languages &&
          movie.languages.some((lang) => lang.toLowerCase().includes(q))) ||
        movie.cast.some((c) => c.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'rating') {
      return [...list].sort((a, b) => Number(b.rating) - Number(a.rating));
    }
    if (sortBy === 'newest') {
      return [...list].sort((a, b) => b.year - a.year);
    }
    if (sortBy === 'title') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [movies, selectedCategory, query, sortBy]);

  return (
    <div className="mx-auto min-h-screen max-w-[1440px] px-6 pt-28 pb-20 md:px-12">
      <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#E50914]">VoriFlix Catalog</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Browse Movies
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            Explore all {movies.length} films by genre, rating, cast, or release year.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Live Search Input */}
          <div className="flex h-10 w-full items-center gap-2.5 rounded-lg border border-white/15 bg-[#121216] px-3.5 focus-within:border-[#E50914] sm:w-64">
            <Search className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, cast..."
              aria-label="Filter movies by keyword"
              className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear filter"
                className="cursor-pointer text-zinc-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Sort Select */}
          <select
            aria-label="Sort movies"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-10 cursor-pointer rounded-lg border border-white/15 bg-[#121216] px-3.5 text-xs font-medium text-white focus:border-[#E50914] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="rating">Sort: Highest Rated</option>
            <option value="newest">Sort: Newest</option>
            <option value="title">Sort: Title (A–Z)</option>
          </select>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div
        role="tablist"
        aria-label="Browse by genre"
        className="mt-6 flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          const count =
            category === 'All'
              ? movies.length
              : movies.filter((m) => m.tags.includes(category)).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`cursor-pointer rounded-md border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'border-[#E50914] bg-[#E50914] text-white'
                  : 'border-white/15 bg-[#121216] text-zinc-300 hover:border-white/35 hover:text-white'
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((movie) => (
            <MovieCard
              key={`browse-${movie.imdbId}`}
              movie={movie}
              language={language}
              onPlay={onPlay}
              onDetails={onDetails}
              isSaved={watchlistIds.includes(movie.imdbId)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      ) : (
        <div className="mt-14 flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#121216] px-6 py-16 text-center">
          <Film className="h-9 w-9 text-zinc-500" aria-hidden="true" />
          <h2 className="mt-4 font-display text-lg font-bold text-white">
            No matching movies
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-zinc-400">
            Try resetting your genre filter or search term to view all available titles.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="mt-6 cursor-pointer rounded-md bg-[#E50914] px-5 py-2 text-xs font-semibold text-white hover:bg-[#F40612]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
