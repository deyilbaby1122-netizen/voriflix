import { Check, ChevronLeft, ChevronRight, Info, Play, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Movie } from '../data/movies';
import type { TranslationStrings } from '../data/translations';
import { MovieArtwork } from './MovieArtwork';

interface HeroBannerProps {
  movie: Movie;
  featuredList: Movie[];
  onSelectFeatured: (movie: Movie) => void;
  onPlay: (movie: Movie) => void;
  onDetails: (movie: Movie) => void;
  isSaved: boolean;
  onToggleSave: (imdbId: string) => void;
  onPauseAutoplay: (paused: boolean) => void;
  t: TranslationStrings;
}

export function HeroBanner({
  movie,
  featuredList,
  onSelectFeatured,
  onPlay,
  onDetails,
  isSaved,
  onToggleSave,
  onPauseAutoplay,
  t,
  language,
}: HeroBannerProps & { language?: 'en' | 'hi' | 'es' | 'ja' }) {
  const currentIndex = featuredList.findIndex((item) => item.imdbId === movie.imdbId);
  const displayTitle = language === 'hi' && movie.hindiTitle ? movie.hindiTitle : movie.title;
  const displaySynopsis =
    language === 'hi' && movie.hindiSynopsis ? movie.hindiSynopsis : movie.synopsis;

  const goPrev = () => {
    const prevIdx = (currentIndex - 1 + featuredList.length) % featuredList.length;
    onSelectFeatured(featuredList[prevIdx]);
  };

  const goNext = () => {
    const nextIdx = (currentIndex + 1) % featuredList.length;
    onSelectFeatured(featuredList[nextIdx]);
  };

  return (
    <section
      aria-label="Featured film spotlight"
      onMouseEnter={() => onPauseAutoplay(true)}
      onMouseLeave={() => onPauseAutoplay(false)}
      className="group/hero relative min-h-[82vh] w-full overflow-hidden bg-[#08080A] pt-24 pb-24 md:min-h-[88vh] md:pt-28"
    >
      {/* Smooth Crossfading Cinema Backdrop */}
      <AnimatePresence mode="wait">
        <motion.div
          key={movie.imdbId}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 0.92, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <MovieArtwork movie={movie} variant="hero" className="object-center" />
        </motion.div>
      </AnimatePresence>

      {/* Deep Cinematic Netflix Scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/40 to-black/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08080A] via-[#08080A]/78 to-transparent"
      />

      {/* Edge Slide Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous featured film"
        className="absolute top-1/2 left-4 z-20 hidden -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/55 p-2.5 text-white/80 opacity-0 backdrop-blur-md transition-all duration-200 group-hover/hero:opacity-100 hover:border-white/40 hover:bg-black/85 hover:text-white md:inline-flex focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-white"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next featured film"
        className="absolute top-1/2 right-4 z-20 hidden -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/55 p-2.5 text-white/80 opacity-0 backdrop-blur-md transition-all duration-200 group-hover/hero:opacity-100 hover:border-white/40 hover:bg-black/85 hover:text-white md:inline-flex focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-white"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex min-h-[60vh] max-w-[1440px] flex-col justify-end px-6 md:min-h-[66vh] md:px-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${movie.imdbId}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <div className="mb-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-zinc-300 md:text-sm">
              <span className="text-[#E50914]">{t.hero.featuredTag}</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span className="tabular-nums">{movie.year}</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span>{movie.genre}</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span className="tabular-nums">{movie.runtime}</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span>{movie.maturity}</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance] sm:text-6xl lg:text-7xl">
              {displayTitle}
            </h1>

            <p className="mt-2.5 text-base font-semibold tracking-tight text-zinc-100 md:text-lg">
              {t.hero.tagline}
            </p>

            <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-zinc-300/95">
              {displaySynopsis}
            </p>

            {/* Authentic Netflix-grade Hero Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onPlay(movie)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-md bg-white px-7 py-2.5 text-sm font-bold text-black whitespace-nowrap shrink-0 shadow-lg transition-all duration-150 hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>{t.hero.play}</span>
              </button>

              <button
                type="button"
                onClick={() => onDetails(movie)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md bg-zinc-500/40 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-zinc-500/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Info className="h-4 w-4" />
                <span>{t.hero.moreInfo}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(movie.imdbId)}
                aria-pressed={isSaved}
                aria-label={isSaved ? 'Remove from My List' : 'Add to My List'}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-black/45 text-white backdrop-blur-md transition-all duration-150 hover:border-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {isSaved ? <Check className="h-5 w-5 text-[#E50914]" /> : <Plus className="h-5 w-5" />}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Centered Carousel Dots Indicator */}
        <div
          role="tablist"
          aria-label="Featured spotlight slides"
          className="mt-10 flex items-center justify-center gap-2.5"
        >
          {featuredList.map((item) => {
            const isActive = item.imdbId === movie.imdbId;
            return (
              <button
                key={item.imdbId}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Spotlight ${item.title}`}
                onClick={() => onSelectFeatured(item)}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isActive
                    ? 'w-8 bg-[#E50914]'
                    : 'w-2 bg-zinc-400/50 hover:bg-zinc-200'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
