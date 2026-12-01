import { Check, ChevronDown, Play, Plus, Star } from 'lucide-react';
import type { Movie } from '../data/movies';
import type { AppLanguage } from '../data/translations';
import { MovieArtwork } from './MovieArtwork';

interface MovieCardProps {
  movie: Movie;
  onPlay: (movie: Movie) => void;
  onDetails: (movie: Movie) => void;
  isSaved: boolean;
  onToggleSave: (imdbId: string) => void;
  compact?: boolean;
  rank?: number;
  progressPercent?: number;
  isWatched?: boolean;
  language?: AppLanguage;
}

export function MovieCard({
  movie,
  onPlay,
  onDetails,
  isSaved,
  onToggleSave,
  compact = false,
  rank,
  progressPercent,
  isWatched = false,
  language = 'en',
}: MovieCardProps) {
  const displayTitle = language === 'hi' && movie.hindiTitle ? movie.hindiTitle : movie.title;
  return (
    <article
      className={`group relative flex flex-col transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-30 ${
        compact ? 'w-[272px] shrink-0 sm:w-[308px]' : 'w-full'
      }`}
    >
      <div className="flex items-end gap-2">
        {typeof rank === 'number' && (
          <span
            aria-hidden="true"
            className="rank-numeral shrink-0 font-display text-6xl leading-[0.82] font-extrabold tracking-tighter select-none sm:text-7xl"
          >
            {rank}
          </span>
        )}

        {/* 16:9 Cinema Frame with smooth hover expansion */}
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-[#141417] shadow-lg transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:border-white/25 group-hover:shadow-[0_18px_38px_rgba(0,0,0,0.85)]">
          <button
            type="button"
            onClick={() => onPlay(movie)}
            className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50914]"
            aria-label={`Play ${movie.title}`}
          >
            <MovieArtwork movie={movie} variant="thumbnail" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
          </button>

          {/* Hover Quick-Action Bar */}
          <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex items-center justify-between gap-2 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => onPlay(movie)}
                aria-label={`Play ${movie.title}`}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-black shadow transition-transform duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-white"
              >
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(movie.imdbId)}
                aria-label={isSaved ? `Remove ${movie.title} from My List` : `Add ${movie.title} to My List`}
                aria-pressed={isSaved}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/70 text-white backdrop-blur-sm transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-white"
              >
                {isSaved ? <Check className="h-3.5 w-3.5 text-[#E50914]" /> : <Plus className="h-3.5 w-3.5" />}
              </button>
            </div>

            <button
              type="button"
              onClick={() => onDetails(movie)}
              aria-label={`More details about ${movie.title}`}
              className="pointer-events-auto inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/70 text-white backdrop-blur-sm transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          {/* Watch Progress Bar */}
          {(isWatched || (typeof progressPercent === 'number' && progressPercent > 0)) && (
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 z-10 h-1 bg-white/20"
            >
              <div
                className={`h-full ${isWatched ? 'bg-emerald-500' : 'bg-[#E50914]'}`}
                style={{
                  width: `${isWatched ? 100 : Math.min(100, Math.max(8, progressPercent ?? 0))}%`,
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Clean unboxed title & metadata */}
      <div className={`mt-2.5 min-w-0 ${typeof rank === 'number' ? 'pl-10 sm:pl-12' : ''}`}>
        <button
          type="button"
          onClick={() => onDetails(movie)}
          className="block w-full cursor-pointer truncate text-left font-display text-sm font-bold tracking-tight text-zinc-100 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        >
          {displayTitle}
        </button>
        <div className="mt-0.5 flex items-center gap-1.5 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1 font-semibold text-amber-400 tabular-nums shrink-0">
            <Star className="h-3 w-3 fill-current" aria-hidden="true" />
            {movie.rating}
          </span>
          <span aria-hidden="true" className="text-zinc-600">·</span>
          <span className="tabular-nums shrink-0">{movie.year}</span>
          <span aria-hidden="true" className="text-zinc-600">·</span>
          <span className="shrink-0 tabular-nums">{movie.runtime}</span>
          <span aria-hidden="true" className="text-zinc-600">·</span>
          <span className="truncate">{movie.maturity}</span>
        </div>
      </div>
    </article>
  );
}
