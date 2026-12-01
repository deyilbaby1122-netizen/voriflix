import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { Movie } from '../data/movies';
import { MovieArtwork } from './MovieArtwork';

interface TheaterPlayerModalProps {
  movie: Movie;
  allMovies: Movie[];
  initialSeason?: number;
  initialEpisode?: number;
  onSwitchMovie: (movie: Movie) => void;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (imdbId: string) => void;
}

export function TheaterPlayerModal({
  movie,
  allMovies,
  initialSeason,
  initialEpisode,
  onSwitchMovie,
  onClose,
  isSaved,
  onToggleSave,
}: TheaterPlayerModalProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [season, setSeason] = useState<number>(
    () => initialSeason ?? movie.defaultSeason ?? 1
  );
  const [episode, setEpisode] = useState<number>(
    () => initialEpisode ?? movie.defaultEpisode ?? 1
  );

  useEffect(() => {
    setSeason(initialSeason ?? movie.defaultSeason ?? 1);
    setEpisode(initialEpisode ?? movie.defaultEpisode ?? 1);
    setIframeLoaded(false);
  }, [movie.imdbId, initialSeason, initialEpisode, movie.defaultSeason, movie.defaultEpisode]);

  const isSeries = Boolean(movie.seasons && movie.seasons.length > 0);
  const currentSeasonSpec = useMemo(
    () => movie.seasons?.find((s) => s.season === season) ?? movie.seasons?.[0],
    [movie.seasons, season]
  );

  const resolvedEmbedUrl = useMemo(() => {
    if (!isSeries) {
      return movie.embedUrl;
    }
    const seriesKey = movie.embedSeriesId ?? movie.imdbId;
    return `https://bingeapi.st/embed/tv/${seriesKey}/${season}/${episode}`;
  }, [isSeries, movie.embedUrl, movie.embedSeriesId, movie.imdbId, season, episode]);

  const displayTitle = movie.title;
  const displaySynopsis = movie.synopsis;

  const handleSelectSeason = (nextSeason: number) => {
    setIframeLoaded(false);
    setSeason(nextSeason);
    setEpisode(1);
  };

  const handleSelectEpisode = (nextEpisode: number) => {
    if (nextEpisode === episode) return;
    setIframeLoaded(false);
    setEpisode(nextEpisode);
  };

  const handlePrevEpisode = () => {
    if (!movie.seasons) return;
    if (episode > 1) {
      handleSelectEpisode(episode - 1);
      return;
    }
    const prevSeasonSpec = movie.seasons.find((s) => s.season === season - 1);
    if (prevSeasonSpec) {
      setIframeLoaded(false);
      setSeason(prevSeasonSpec.season);
      setEpisode(prevSeasonSpec.episodes);
    }
  };

  const handleNextEpisode = () => {
    if (!movie.seasons || !currentSeasonSpec) return;
    if (episode < currentSeasonSpec.episodes) {
      handleSelectEpisode(episode + 1);
      return;
    }
    const nextSeasonSpec = movie.seasons.find((s) => s.season === season + 1);
    if (nextSeasonSpec) {
      setIframeLoaded(false);
      setSeason(nextSeasonSpec.season);
      setEpisode(1);
    }
  };

  const hasPrevEpisode = isSeries && (episode > 1 || season > (movie.seasons?.[0]?.season ?? 1));
  const hasNextEpisode =
    isSeries &&
    Boolean(
      currentSeasonSpec &&
        (episode < currentSeasonSpec.episodes ||
          movie.seasons?.some((s) => s.season === season + 1))
    );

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
                {displayTitle}
                {isSeries ? ` · S${season} E${episode}` : ''}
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

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {isSeries && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrevEpisode}
                disabled={!hasPrevEpisode}
                aria-label="Previous episode"
                className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-md border border-white/15 bg-white/8 px-2.5 text-xs font-medium text-zinc-100 transition-colors hover:border-white/35 hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Prev Ep</span>
              </button>
              <button
                type="button"
                onClick={handleNextEpisode}
                disabled={!hasNextEpisode}
                aria-label="Next episode"
                className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-md border border-white/15 bg-white/8 px-2.5 text-xs font-medium text-zinc-100 transition-colors hover:border-white/35 hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span className="hidden sm:inline">Next Ep</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => onToggleSave(movie.imdbId)}
            aria-pressed={isSaved}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-white/35 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
          >
            {isSaved ? <Check className="h-4 w-4 text-[#E50914]" /> : <Plus className="h-4 w-4" />}
            <span>{isSaved ? 'Saved' : 'My List'}</span>
          </button>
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
                  Loading {movie.title}
                  {isSeries ? ` · Season ${season} Episode ${episode}` : ''}...
                </p>
              </div>
            )}

            <iframe
              key={`${movie.imdbId}-${season}-${episode}`}
              src={resolvedEmbedUrl}
              title={isSeries ? `${movie.title} Season ${season} Episode ${episode}` : movie.title}
              width="100%"
              height="100%"
              frameBorder={0}
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              onLoad={() => setIframeLoaded(true)}
              className="relative z-10 h-full w-full border-0"
            />
          </div>

          {isSeries && movie.seasons && currentSeasonSpec && (
            <div className="rounded-xl border border-white/10 bg-[#101014] p-4 md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                <div>
                  <h3 className="font-display text-sm font-bold tracking-tight text-white">
                    Seasons &amp; Episodes ({movie.seasons.length}{' '}
                    {movie.seasons.length === 1 ? 'Season' : 'Seasons'})
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Select any {movie.seasons.length === 1 ? 'episode' : 'season and episode'} below.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {movie.seasons.map((s) => (
                    <button
                      key={s.season}
                      type="button"
                      onClick={() => handleSelectSeason(s.season)}
                      className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        s.season === season
                          ? 'bg-[#E50914] text-white'
                          : 'border border-white/10 bg-white/5 text-zinc-300 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      S{s.season}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12">
                {Array.from({ length: currentSeasonSpec.episodes }, (_, i) => i + 1).map(
                  (ep) => {
                    const active = ep === episode;
                    return (
                      <button
                        key={ep}
                        type="button"
                        onClick={() => handleSelectEpisode(ep)}
                        aria-current={active ? 'true' : undefined}
                        className={`cursor-pointer rounded-md border py-2 text-xs font-semibold tabular-nums transition-colors ${
                          active
                            ? 'border-[#E50914] bg-[#E50914]/20 text-white'
                            : 'border-white/10 bg-white/5 text-zinc-300 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        Ep {ep}
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          )}

          <div className="border-t border-white/10 pt-5">
            <p className="max-w-3xl text-sm leading-relaxed text-zinc-300">{displaySynopsis}</p>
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
