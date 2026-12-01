import type { Movie } from '../data/movies';

const SERIES_PROGRESS_KEY = 'veflix_series_progress_v1';

export interface SeriesProgressEntry {
  lastSeason: number;
  lastEpisode: number;
  watchedKeys: string[];
  updatedAt: number;
}

export type SeriesProgressMap = Record<string, SeriesProgressEntry>;

export function makeEpisodeKey(season: number, episode: number): string {
  return `${season}-${episode}`;
}

export function loadSeriesProgressMap(): SeriesProgressMap {
  try {
    const raw = localStorage.getItem(SERIES_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as SeriesProgressMap) : {};
  } catch {
    return {};
  }
}

export function saveSeriesProgressMap(map: SeriesProgressMap): void {
  try {
    localStorage.setItem(SERIES_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota restrictions
  }
}

export function recordSeriesEpisodeWatch(
  imdbId: string,
  season: number,
  episode: number
): SeriesProgressMap {
  const current = loadSeriesProgressMap();
  const prev = current[imdbId] ?? {
    lastSeason: season,
    lastEpisode: episode,
    watchedKeys: [],
    updatedAt: Date.now(),
  };
  const key = makeEpisodeKey(season, episode);
  const watchedSet = new Set(prev.watchedKeys);
  watchedSet.add(key);

  const next: SeriesProgressMap = {
    ...current,
    [imdbId]: {
      lastSeason: season,
      lastEpisode: episode,
      watchedKeys: Array.from(watchedSet),
      updatedAt: Date.now(),
    },
  };
  saveSeriesProgressMap(next);
  return next;
}

export function toggleSeriesEpisodeWatched(
  imdbId: string,
  season: number,
  episode: number
): SeriesProgressMap {
  const current = loadSeriesProgressMap();
  const prev = current[imdbId] ?? {
    lastSeason: season,
    lastEpisode: episode,
    watchedKeys: [],
    updatedAt: Date.now(),
  };
  const key = makeEpisodeKey(season, episode);
  const exists = prev.watchedKeys.includes(key);
  const watchedKeys = exists
    ? prev.watchedKeys.filter((k) => k !== key)
    : [...prev.watchedKeys, key];

  const next: SeriesProgressMap = {
    ...current,
    [imdbId]: {
      ...prev,
      watchedKeys,
      updatedAt: Date.now(),
    },
  };
  saveSeriesProgressMap(next);
  return next;
}

export function getSeriesCompletionPercent(
  movie: Movie,
  entry?: SeriesProgressEntry
): number | undefined {
  if (!movie.seasons || movie.seasons.length === 0 || !entry) return undefined;
  const totalEps = movie.seasons.reduce((sum, s) => sum + s.episodes, 0);
  if (totalEps <= 0 || entry.watchedKeys.length === 0) return undefined;
  return Math.min(100, Math.max(6, Math.round((entry.watchedKeys.length / totalEps) * 100)));
}
