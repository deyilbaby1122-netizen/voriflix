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

const DEFAULT_KEYWORDS =
  'VoriFlix, watch movies online, stream TV shows, streaming platform, online cinema, HD movies, action movies, drama films, comedy, horror, fantasy, watchlist';

function toIsoDuration(runtime: string): string {
  const hoursMatch = runtime.match(/(\d+)h/);
  const minsMatch = runtime.match(/(\d+)m/);
  const hours = hoursMatch ? Number(hoursMatch[1]) : 0;
  const mins = minsMatch ? Number(minsMatch[1]) : 0;
  return `PT${hours > 0 ? `${hours}H` : ''}${mins > 0 ? `${mins}M` : ''}`;
}

function getSameAsUrl(movie: Movie): string | undefined {
  if (movie.embedSeriesId) {
    return `https://www.themoviedb.org/tv/${movie.embedSeriesId}`;
  }
  if (movie.imdbId.startsWith('tt')) {
    return `https://www.imdb.com/title/${movie.imdbId}/`;
  }
  return undefined;
}

function clampMetaDescription(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= 160) return clean;
  return `${clean.slice(0, 157).trimEnd()}...`;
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

    const configuredOrigin = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
    const origin = configuredOrigin
      ? configuredOrigin.replace(/\/+$/, '')
      : 'https://voriflix.vercel.app';
    const baseUrl = `${origin}/`;
    const defaultImage = `${origin}/assets/aistudio/Screenshot_2026-12-01_121533_73a2381e.png`;

    let pageTitle = 'VoriFlix — Watch Movies & TV Shows Online';
    let ogType = 'website';
    let description =
      'VoriFlix is an online movie streaming platform. Watch Spider-Man: Brand New Day, Ramayana: Part 1, Godzilla Minus Zero, action, drama, comedy, and horror in HD.';
    let keywords = `${DEFAULT_KEYWORDS}, voriflix, Vori Flix, Spider-Man Brand New Day, Ramayana Part 1, Godzilla Minus Zero, Baaghi 4, Wildwood`;
    let ogImage = defaultImage;
    let canonicalUrl = baseUrl;
    let jsonLdPayload: Record<string, unknown>;

    if (activePage === 'details') {
      const isSeries = Boolean(selectedMovie.seasons && selectedMovie.seasons.length > 0);
      ogType = isSeries ? 'video.tv_show' : 'video.movie';
      pageTitle = `${selectedMovie.title} (${selectedMovie.year}) — Watch on VoriFlix`;
      description = clampMetaDescription(
        `Stream ${selectedMovie.title} (${selectedMovie.year}) on VoriFlix. ${selectedMovie.synopsis}`
      );
      keywords = `${selectedMovie.title}, ${selectedMovie.hindiTitle ? `${selectedMovie.hindiTitle}, ` : ''}watch ${selectedMovie.title} online, ${selectedMovie.tags.join(', ')}, ${selectedMovie.director}, Hindi, English, VoriFlix`;
      ogImage = `${origin}${selectedMovie.thumbnailUrl}`;
      canonicalUrl = `${baseUrl}?movie=${selectedMovie.imdbId}`;

      const sameAsUrl = getSameAsUrl(selectedMovie);
      const itemSchema = isSeries
        ? {
            '@type': 'TVSeries',
            name: selectedMovie.title,
            ...(sameAsUrl ? { sameAs: sameAsUrl } : {}),
            description: selectedMovie.synopsis,
            image: ogImage,
            url: canonicalUrl,
            startDate: String(selectedMovie.year),
            numberOfSeasons: selectedMovie.seasons?.length ?? 1,
            numberOfEpisodes:
              selectedMovie.seasons?.reduce((sum, s) => sum + s.episodes, 0) ?? 6,
            contentRating: selectedMovie.maturity,
            inLanguage: selectedMovie.languages ?? ['Hindi', 'English'],
            genre: selectedMovie.tags,
            creator: {
              '@type': 'Person',
              name: selectedMovie.director,
            },
            actor: selectedMovie.cast.map((actorName) => ({
              '@type': 'Person',
              name: actorName,
            })),
          }
        : {
            '@type': 'Movie',
            name: selectedMovie.title,
            description: selectedMovie.synopsis,
            image: ogImage,
            url: canonicalUrl,
            ...(sameAsUrl ? { sameAs: sameAsUrl } : {}),
            datePublished: String(selectedMovie.year),
            duration: toIsoDuration(selectedMovie.runtime),
            contentRating: selectedMovie.maturity,
            inLanguage: selectedMovie.languages ?? ['English'],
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

      jsonLdPayload = {
        '@context': 'https://schema.org',
        '@graph': [
          itemSchema,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'VoriFlix',
                item: baseUrl,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: selectedMovie.category,
                item: `${baseUrl}?browse=${encodeURIComponent(selectedMovie.category)}`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: selectedMovie.title,
                item: canonicalUrl,
              },
            ],
          },
        ],
      };
    } else if (activePage === 'browse') {
      const catLabel =
        browseCategory === 'All' ? 'Movies & TV Shows' : `${browseCategory} Movies & Shows`;
      pageTitle = `VoriFlix — Browse ${catLabel} Online`;
      description = clampMetaDescription(
        `Browse and stream ${catLabel.toLowerCase()} on VoriFlix. Filter by genre, rating, and release year to watch HD cinema instantly.`
      );
      keywords = `${browseCategory} movies, watch ${browseCategory.toLowerCase()} online, ${DEFAULT_KEYWORDS}`;
      canonicalUrl = `${baseUrl}?browse=${encodeURIComponent(browseCategory)}`;

      jsonLdPayload = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: pageTitle,
            description,
            url: canonicalUrl,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'VoriFlix',
                item: baseUrl,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: catLabel,
                item: canonicalUrl,
              },
            ],
          },
        ],
      };
    } else if (activePage === 'mylist') {
      pageTitle = 'VoriFlix — My Watchlist & Saved Movies';
      description =
        'Manage your personal VoriFlix watchlist, mark watched movies and TV shows, and resume streaming anytime on mobile or desktop.';
      canonicalUrl = `${baseUrl}?page=mylist`;
      jsonLdPayload = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: pageTitle,
        description,
        url: canonicalUrl,
      };
    } else if (activePage === 'signin' || activePage === 'signup') {
      pageTitle =
        activePage === 'signin'
          ? 'VoriFlix — Sign In to Watch Movies Online'
          : 'VoriFlix — Create Your Streaming Account';
      description =
        'Sign in or join VoriFlix to sync your watchlist, save viewing progress across devices, and stream curated HD movies anytime.';
      jsonLdPayload = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: pageTitle,
        description,
        url: baseUrl,
      };
    } else if (activePage === 'profile') {
      pageTitle = 'VoriFlix — Profile & Streaming Preferences';
      description =
        'Customize your VoriFlix profile, preferred streaming language, playback settings, and personal movie watchlist.';
      jsonLdPayload = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: pageTitle,
        description,
        url: baseUrl,
      };
    } else {
      jsonLdPayload = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'VoriFlix Trending Movies & Cinema Catalog',
        itemListElement: movies.map((movie, idx) => {
          const sameAsUrl = getSameAsUrl(movie);
          const isSeries = Boolean(movie.seasons && movie.seasons.length > 0);
          return {
            '@type': 'ListItem',
            position: idx + 1,
            url: `${baseUrl}?movie=${movie.imdbId}`,
            item: {
              '@type': isSeries ? 'TVSeries' : 'Movie',
              name: movie.title,
              ...(isSeries
                ? { startDate: String(movie.year) }
                : { datePublished: String(movie.year) }),
              image: `${origin}${movie.thumbnailUrl}`,
              genre: movie.tags,
              [isSeries ? 'creator' : 'director']: {
                '@type': 'Person',
                name: movie.director,
              },
              ...(sameAsUrl ? { sameAs: sameAsUrl } : {}),
            },
          };
        }),
      };
    }

    document.title = pageTitle;
    upsertCanonical(canonicalUrl);
    upsertMetaTag('name', 'description', description);
    upsertMetaTag('name', 'keywords', keywords);
    upsertMetaTag('property', 'og:type', ogType);
    upsertMetaTag('property', 'og:title', pageTitle);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', ogImage);
    upsertMetaTag('name', 'twitter:title', pageTitle);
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
