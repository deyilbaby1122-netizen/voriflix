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

  if (variant === 'hero') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#06080A] ${className}`}
        role="img"
        aria-label={`${movie.title} backdrop`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_72%_32%,rgba(16,185,129,0.22),transparent_48%),radial-gradient(circle_at_35%_65%,rgba(229,9,20,0.18),transparent_55%),linear-gradient(135deg,#090C10_0%,#050507_100%)]"
        />
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full opacity-20"
          viewBox="0 0 1200 675"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="840" cy="240" r="210" stroke="url(#heroRing)" strokeWidth="1.2" />
          <circle cx="840" cy="240" r="145" stroke="url(#heroRing)" strokeWidth="0.8" strokeDasharray="6 8" />
          <path d="M120 560 L1080 120" stroke="url(#heroRing)" strokeWidth="0.7" />
          <defs>
            <linearGradient id="heroRing" x1="0" y1="0" x2="1200" y2="675" gradientUnits="userSpaceOnUse">
              <stop stopColor="#34D399" stopOpacity="0.6" />
              <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.25" />
              <stop offset="1" stopColor="#E50914" stopOpacity="0.6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#090B0E] p-4 text-center ${className}`}
      role="img"
      aria-label={`${movie.title} artwork`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(16,185,129,0.2),transparent_55%),radial-gradient(circle_at_20%_85%,rgba(229,9,20,0.22),transparent_55%)]"
      />
      <Film className="relative z-10 mb-2 h-6 w-6 text-[#E50914]" aria-hidden="true" />
      <span className="relative z-10 font-display text-sm font-bold tracking-tight text-white [text-wrap:balance]">
        {movie.title}
      </span>
      <span className="relative z-10 mt-1 text-xs font-medium text-zinc-400">
        {movie.year} · {movie.maturity}
      </span>
    </div>
  );
}
