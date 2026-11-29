import { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, Play, Trash2 } from 'lucide-react';
import { MovieArtwork } from '../components/MovieArtwork';
import type { WatchlistEntry } from '../context/AuthContext';
import type { Movie } from '../data/movies';

type ListFilter = 'all' | 'unwatched' | 'watched';

interface MyListPageProps {
  movies: Movie[];
  watchlist: Record<string, WatchlistEntry>;
  onPlay: (movie: Movie) => void;
  onDetails: (movie: Movie) => void;
  onRemove: (imdbId: string) => void;
  onToggleWatched: (imdbId: string) => void;
  onBrowseMovies: () => void;
}

export function MyListPage({
  movies,
  watchlist,
  onPlay,
  onDetails,
  onRemove,
  onToggleWatched,
  onBrowseMovies,
}: MyListPageProps) {
  const [filter, setFilter] = useState<ListFilter>('all');

  const savedMovies = useMemo(() => {
    return movies
      .filter((movie) => Boolean(watchlist[movie.imdbId]))
      .filter((movie) => {
        const entry = watchlist[movie.imdbId];
        if (filter === 'watched') return entry.watched;
        if (filter === 'unwatched') return !entry.watched;
        return true;
      });
  }, [movies, watchlist, filter]);

  const totalCount = Object.keys(watchlist).length;
  const watchedCount = Object.values(watchlist).filter((e) => e.watched).length;

  return (
    <div className="mx-auto min-h-screen max-w-[1440px] px-6 pt-28 pb-20 md:px-12">
      <div className="flex flex-col gap-5 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#E50914]">Personal Watchlist</p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            My List ({totalCount})
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            Save films to watch later, mark titles as watched, or launch playback anytime.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter watchlist"
          className="flex flex-wrap items-center gap-1.5 rounded-lg border border-white/10 bg-[#121216] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            onClick={() => setFilter('all')}
            className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap ${
              filter === 'all' ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            All ({totalCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'unwatched'}
            onClick={() => setFilter('unwatched')}
            className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap ${
              filter === 'unwatched' ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            To Watch ({totalCount - watchedCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'watched'}
            onClick={() => setFilter('watched')}
            className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap ${
              filter === 'watched' ? 'bg-[#E50914] text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Watched ({watchedCount})
          </button>
        </div>
      </div>

      {savedMovies.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedMovies.map((movie) => {
            const entry = watchlist[movie.imdbId];
            return (
              <article
                key={movie.imdbId}
                className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141417]"
              >
                <button
                  type="button"
                  onClick={() => onPlay(movie)}
                  className="group relative aspect-video w-full cursor-pointer overflow-hidden bg-black text-left"
                >
                  <MovieArtwork
                    movie={movie}
                    variant="thumbnail"
                    className="transition-transform duration-200 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-black">
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Play
                    </span>
                  </div>
                  {entry?.watched && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-emerald-500" />
                  )}
                </button>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <button
                      type="button"
                      onClick={() => onDetails(movie)}
                      className="cursor-pointer text-left font-display text-base font-bold text-white hover:text-[#E50914]"
                    >
                      {movie.title}
                    </button>
                    <p className="mt-1 text-xs text-zinc-400">
                      {movie.year} · {movie.runtime} · ★ {movie.rating}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                    <button
                      type="button"
                      onClick={() => onToggleWatched(movie.imdbId)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        entry?.watched
                          ? 'bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                          : 'bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{entry?.watched ? 'Watched' : 'Mark Watched'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemove(movie.imdbId)}
                      aria-label={`Remove ${movie.title} from My List`}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-red-500/15 hover:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-12 flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#121216] px-6 py-16 text-center">
          <Bookmark className="h-9 w-9 text-zinc-500" aria-hidden="true" />
          <h2 className="mt-4 font-display text-xl font-bold text-white">
            {totalCount === 0
              ? 'Your watchlist is empty'
              : 'No titles match this filter'}
          </h2>
          <p className="mt-2 max-w-md text-sm text-zinc-400">
            {totalCount === 0
              ? 'Click the + button on any movie card to save it here for quick streaming later.'
              : 'Switch tabs above to view your remaining saved movies.'}
          </p>
          <button
            type="button"
            onClick={totalCount === 0 ? onBrowseMovies : () => setFilter('all')}
            className="mt-6 cursor-pointer rounded-md bg-[#E50914] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#F40612]"
          >
            {totalCount === 0 ? 'Browse Movies' : 'View All Saved'}
          </button>
        </div>
      )}
    </div>
  );
}
