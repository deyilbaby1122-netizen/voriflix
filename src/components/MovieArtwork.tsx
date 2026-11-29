import { useState } from 'react';
import { Film } from 'lucide-react';
import type { Movie } from '../data/movies';

interface MovieArtworkProps {
  movie: Movie;
  variant?: 'thumbnail' | 'hero';
  className?: string;
}

export function MovieArtwork({
  movie,
  variant = 'thumbnail',
  className = '',
}: MovieArtworkProps) {
  const primarySrc =
    variant === 'hero' && movie.heroImageUrl
      ? movie.heroImageUrl
      : movie.thumbnailUrl;

  const [imgSrc, setImgSrc] = useState(primarySrc);
  const [failed, setFailed] = useState(false);

  // Keep synced when featured movie changes
  if (imgSrc !== primarySrc && !failed) {
    setImgSrc(primarySrc);
  }

  if (!failed && imgSrc) {
    return (
      <img
        src={imgSrc}
        alt={`${movie.title} (${movie.year}) — ${movie.genre}`}
        loading={variant === 'hero' ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={variant === 'hero' ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => {
          if (imgSrc !== movie.thumbnailUrl && movie.thumbnailUrl) {
            setImgSrc(movie.thumbnailUrl);
          } else {
            setFailed(true);
          }
        }}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-4 text-center ${className}`}
      role="img"
      aria-label={`${movie.title} artwork`}
    >
      <Film className="mb-2 h-6 w-6 text-[#E50914]" aria-hidden="true" />
      <span className="font-display text-sm font-bold text-white">{movie.title}</span>
      <span className="mt-1 text-xs text-zinc-400">{movie.year}</span>
    </div>
  );
}
