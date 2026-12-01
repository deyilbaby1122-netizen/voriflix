import { ArrowLeft, Check, CheckCircle2, Play, Plus, Star } from 'lucide-react';
import { MovieArtwork } from '../components/MovieArtwork';
import { MovieCard } from '../components/MovieCard';
import type { Movie } from '../data/movies';

interface MovieDetailsPageProps {
  movie: Movie;
  allMovies: Movie[];
  isSaved: boolean;
  isWatched: boolean;
  watchlistIds: string[];
  onPlay: (movie: Movie) => void;
  onSelectMovie: (movie: Movie) => void;
  onToggleSave: (imdbId: string) => void;
  onToggleWatched: (imdbId: string) => void;
  onBack: () => void;
}

export function MovieDetailsPage({
  movie,
  allMovies,
  isSaved,
  isWatched,
  watchlistIds,
  onPlay,
  onSelectMovie,
  onToggleSave,
  onToggleWatched,
  onBack,
}: MovieDetailsPageProps) {
  const related = allMovies
    .filter((item) => item.imdbId !== movie.imdbId)
    .sort((a, b) => {
      const aScore = a.tags.filter((t) => movie.tags.includes(t)).length;
      const bScore = b.tags.filter((t) => movie.tags.includes(t)).length;
      return bScore - aScore;
    })
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[#08080A] pb-20">
      {/* Full-bleed Backdrop Header */}
      <div className="relative min-h-[68vh] w-full overflow-hidden pt-24 pb-12 md:min-h-[74vh]">
        <div className="absolute inset-0">
          <MovieArtwork
            movie={movie}
            variant="hero"
            className="opacity-90"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/55 to-black/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#08080A] via-[#08080A]/75 to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[54vh] max-w-[1440px] flex-col justify-between px-6 md:px-12">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-white/20 bg-black/55 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:border-white/40 hover:bg-black/80"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>
          </div>

          <div className="mt-10 max-w-2xl">
            <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-zinc-300 md:text-sm">
              <span className="inline-flex items-center gap-1 text-amber-400 tabular-nums">
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                {movie.rating}
              </span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span className="tabular-nums">{movie.year}</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span className="tabular-nums">{movie.runtime}</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span>{movie.maturity}</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span>{movie.genre}</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-5xl lg:text-6xl">
              {movie.title}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-200 md:text-base">
              {movie.synopsis}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onPlay(movie)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-md bg-[#E50914] px-7 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-lg transition-colors hover:bg-[#F40612]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Play Now</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(movie.imdbId)}
                aria-pressed={isSaved}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md whitespace-nowrap shrink-0 transition-colors hover:bg-white/20"
              >
                {isSaved ? <Check className="h-4 w-4 text-[#E50914]" /> : <Plus className="h-4 w-4" />}
                <span>{isSaved ? 'In My List' : 'Add to My List'}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWatched(movie.imdbId)}
                aria-pressed={isWatched}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-white/20 bg-black/50 px-5 py-2.5 text-sm font-medium text-zinc-200 backdrop-blur-md whitespace-nowrap shrink-0 transition-colors hover:border-white/45 hover:text-white"
              >
                <CheckCircle2
                  className={`h-4 w-4 ${isWatched ? 'text-emerald-400' : 'text-zinc-400'}`}
                />
                <span>{isWatched ? 'Watched' : 'Mark as Watched'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Metadata & Official Thumbnail Preview */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-[1.2fr_1fr]">
          <dl className="grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-zinc-500">Director</dt>
              <dd className="mt-1 text-sm font-semibold text-white">{movie.director}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-zinc-500">Runtime &amp; Rating</dt>
              <dd className="mt-1 text-sm font-semibold text-zinc-200">
                {movie.runtime} · {movie.maturity}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium text-zinc-500">Starring</dt>
              <dd className="mt-1 text-sm text-zinc-200">{movie.cast.join(' · ')}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium text-zinc-500">Genres</dt>
              <dd className="mt-1 text-sm text-zinc-200">{movie.tags.join(' · ')}</dd>
            </div>
          </dl>

          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141417]">
            <button
              type="button"
              onClick={() => onPlay(movie)}
              className="group relative block aspect-video w-full cursor-pointer overflow-hidden"
              aria-label={`Launch ${movie.title} stream`}
            >
              <MovieArtwork
                movie={movie}
                variant="thumbnail"
                className="transition-transform duration-200 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E50914] px-5 py-2 text-xs font-semibold text-white shadow-lg">
                  <Play className="h-4 w-4 fill-current" />
                  Stream Film
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* More Like This */}
        <section aria-label="More like this" className="mt-14 border-t border-white/10 pt-10">
          <h2 className="mb-6 font-display text-xl font-bold tracking-tight text-white">
            More Like This
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <MovieCard
                key={`related-${item.imdbId}`}
                movie={item}
                onPlay={onPlay}
                onDetails={onSelectMovie}
                isSaved={watchlistIds.includes(item.imdbId)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
