import { useEffect } from 'react';
import type { AppPage } from '../components/Navbar';
import type { GenreCategory, Movie } from '../data/movies';
import type { AppLanguage } from '../data/translations';

interface UseSeoOptions {
  activePage: AppPage;
  browseCategory: 'All' | GenreCategory;
  selectedMovie: Movie;
  movies: Movie[];
  language: AppLanguage;
}

function toIsoDuration(runtime: string): string {
  const hoursMatch = runtime.match(/(\d+)h/);
  const minsMatch = runtime.match(/(\d+)m/);
  const hours = hoursMatch ? Number(hoursMatch[1]) : 0;
  const mins = minsMatch ? Number(minsMatch[1]) : 0;
  return `PT${hours > 0 ? `${hours}H` : ''}${mins > 0 ? `${mins}M` : ''}`;
}

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function useSeo({
  activePage,
  browseCategory,
  selectedMovie,
  movies,
  language,
}: UseSeoOptions) {
  useEffect(() => {
    document.documentElement.lang = language;

    const origin = window.location.origin;
    const baseUrl = `${origin}${window.location.pathname}`;
    const defaultImage = `${origin}/assets/aistudio/ramayana_510a1f66.png`;

    let ogType = 'website';
    let ogTitle = 'VEFLIX — Stream Curated Movies & Cinema Online';
    let description =
      'Stream epic blockbusters, action thrillers, fantasy adventures, and curated documentaries on VEFLIX. Search genres, watch instantly, and build your watchlist.';
    let ogImage = defaultImage;
    let canonicalUrl = baseUrl;
    let jsonLdPayload: Record<string, unknown>;

    if (activePage === 'details') {
      ogType = 'video.movie';
      ogTitle = `${selectedMovie.title} (${selectedMovie.year}) — Watch on VEFLIX`;
      description = selectedMovie.synopsis.slice(0, 158);
      ogImage = `${origin}${selectedMovie.thumbnailUrl}`;
      canonicalUrl = `${baseUrl}?movie=${selectedMovie.imdbId}`;

      jsonLdPayload = {
        '@context': 'https://schema.org',
        '@type': 'Movie',
        name: selectedMovie.title,
        description: selectedMovie.synopsis,
        image: ogImage,
        url: canonicalUrl,
        sameAs: `https://www.imdb.com/title/${selectedMovie.imdbId}/`,
        datePublished: String(selectedMovie.year),
        duration: toIsoDuration(selectedMovie.runtime),
        contentRating: selectedMovie.maturity,
        genre: selectedMovie.tags,
        director: {
          '@type': 'Person',
          name: selectedMovie.director,
        },
        actor: selectedMovie.cast.map((actorName) => ({
          '@type': 'Person',
          name: actorName,
        })),
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: selectedMovie.rating,
          bestRating: '10',
          worstRating: '1',
          ratingCount: 1200,
        },
      };
    } else if (activePage === 'browse') {
      const catLabel = browseCategory === 'All' ? 'All Movies & Genres' : `${browseCategory} Movies`;
      ogTitle = `VEFLIX — Browse ${catLabel}`;
      description = `Explore ${catLabel.toLowerCase()} streaming on VEFLIX. Filter by rating, release year, and genre to discover your next favorite film.`;
      canonicalUrl = `${baseUrl}?browse=${encodeURIComponent(browseCategory)}`;

      jsonLdPayload = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `VEFLIX — ${catLabel}`,
        description,
        url: canonicalUrl,
      };
    } else if (activePage === 'mylist') {
      ogTitle = 'VEFLIX — My Watchlist & Saved Cinema';
      description =
        'Manage your personal VEFLIX watchlist, track watched films, and resume playback anytime across devices.';
      jsonLdPayload = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: ogTitle,
        description,
        url: baseUrl,
      };
    } else {
      jsonLdPayload = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'VEFLIX Top Streaming Catalog',
        itemListElement: movies.map((movie, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Movie',
            name: movie.title,
            datePublished: String(movie.year),
            image: `${origin}${movie.thumbnailUrl}`,
            genre: movie.tags,
            director: {
              '@type': 'Person',
              name: movie.director,
            },
            sameAs: `https://www.imdb.com/title/${movie.imdbId}/`,
          },
        })),
      };
    }

    upsertCanonical(canonicalUrl);
    upsertMetaTag('name', 'description', description);
    upsertMetaTag('property', 'og:type', ogType);
    upsertMetaTag('property', 'og:title', ogTitle);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', ogImage);
    upsertMetaTag('name', 'twitter:title', ogTitle);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', ogImage);

    let script = document.getElementById('veflix-dynamic-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'veflix-dynamic-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLdPayload);
  }, [activePage, browseCategory, selectedMovie, movies, language]);
}
