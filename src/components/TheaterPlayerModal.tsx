import { useState } from 'react';
import { ArrowLeft, Check, ExternalLink, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import type { Movie } from '../data/movies';
import { MovieArtwork } from './MovieArtwork';

interface TheaterPlayerModalProps {
  movie: Movie;
  allMovies: Movie[];
  onSwitchMovie: (movie: Movie) => void;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (imdbId: string) => void;
}

export function TheaterPlayerModal({
  movie,
  allMovies,
  onSwitchMovie,
  onClose,
  isSaved,
  onToggleSave,
}: TheaterPlayerModalProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-label={`Playing ${movie.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#050507]/98 backdrop-blur-xl"
    >
      {/* Top Theater Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 md:px-10">
        <div className="flex min-w-0 items-center gap-4">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back to browse"
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-white/35 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
              <h2 className="truncate font-display text-base font-bold tracking-tight text-white md:text-lg">
                {movie.title}
              </h2>
              <span aria-hidden="true" className="hidden text-zinc-600 sm:inline">·</span>
              <span className="hidden text-xs font-medium text-zinc-400 tabular-nums sm:inline">
                {movie.year}
              </span>
              <span aria-hidden="true" className="hidden text-zinc-600 sm:inline">·</span>
              <span className="hidden text-xs font-medium text-zinc-400 sm:inline">
                {movie.maturity}
              </span>
            </div>
            <p className="truncate text-xs text-zinc-400">
              {movie.director} · {movie.runtime}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onToggleSave(movie.imdbId)}
            aria-pressed={isSaved}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-white/35 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
          >
            {isSaved ? <Check className="h-4 w-4 text-[#E50914]" /> : <Plus className="h-4 w-4" />}
            <span>{isSaved ? 'Saved' : 'My List'}</span>
          </button>

          <a
            href={movie.embedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-white/35 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
          >
            <span>Open Player Tab</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Main Widescreen Iframe Stage */}
      <div className="flex-1 overflow-y-auto px-4 py-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex max-w-6xl flex-col gap-6"
        >
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/15 bg-black shadow-[0_24px_70px_rgba(0,0,0,0.9)]">
            {!iframeLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0B0E]">
                <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/20 border-t-[#E50914]" />
                <p className="mt-3 text-xs font-medium text-zinc-400">
                  Loading {movie.title}...
                </p>
              </div>
            )}

            <iframe
              key={movie.imdbId}
              src={movie.embedUrl}
              title={movie.title}
              width="100%"
              height="100%"
              frameBorder={0}
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              onLoad={() => setIframeLoaded(true)}
              className="relative z-10 h-full w-full border-0"
            />
          </div>

          <div className="border-t border-white/10 pt-5">
            <p className="max-w-3xl text-sm leading-relaxed text-zinc-300">{movie.synopsis}</p>
            <p className="mt-2 text-xs text-zinc-500">
              Starring <span className="text-zinc-300">{movie.cast.join(', ')}</span>
            </p>
          </div>

          {/* Visual Thumbnail Switcher Strip */}
          <div className="pb-6">
            <h3 className="mb-3 font-display text-sm font-bold tracking-tight text-zinc-200">
              Switch Film ({allMovies.length} Available)
            </h3>
            <div className="flex items-stretch gap-3 overflow-x-auto pb-2 no-scrollbar">
              {allMovies.map((item) => {
                const isCurrent = item.imdbId === movie.imdbId;
                return (
                  <button
                    key={item.imdbId}
                    type="button"
                    onClick={() => {
                      setIframeLoaded(false);
                      onSwitchMovie(item);
                    }}
                    className={`group flex w-44 shrink-0 cursor-pointer flex-col overflow-hidden rounded-lg border text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-white ${
                      isCurrent
                        ? 'border-[#E50914] bg-[#E50914]/15 ring-1 ring-[#E50914]'
                        : 'border-white/10 bg-[#141417] hover:border-white/35'
                    }`}
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-black">
                      <MovieArtwork
                        movie={item}
                        variant="thumbnail"
                        className="transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-2.5">
                      <span className="block truncate text-xs font-semibold text-white">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-zinc-400">
                        {item.year} · {item.runtime}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
