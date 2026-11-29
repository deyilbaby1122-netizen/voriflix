const CATEGORIES = [
  'All',
  'Action',
  'Comedy',
  'Drama',
  'Horror',
  'Sci-Fi',
  'Fantasy',
  'Documentary',
];

const MOVIE_IDS = [
  'tt27988879',
  'tt34384661',
  'tt6203702',
  'tt2056785',
  'tt23790696',
  'tt41087705',
  'tt39390582',
  'tt43656794',
  'tt45368240',
];

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export default function handler(req, res) {
  const protoHeader = req.headers['x-forwarded-proto'];
  const proto = Array.isArray(protoHeader)
    ? protoHeader[0]
    : (protoHeader || 'https').split(',')[0].trim();
  const hostHeader = req.headers['x-forwarded-host'] || req.headers.host;
  const host = Array.isArray(hostHeader) ? hostHeader[0] : hostHeader;

  const baseUrl =
    process.env.VITE_SITE_URL?.replace(/\/$/, '') ||
    (host
      ? `${proto}://${host}`
      : process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'https://voriflix.vercel.app');

  const today = new Date().toISOString().split('T')[0];

  const entries = [
    { loc: `${baseUrl}/`, changefreq: 'daily', priority: '1.0' },
    ...CATEGORIES.map((category) => ({
      loc: `${baseUrl}/?browse=${encodeURIComponent(category)}`,
      changefreq: category === 'All' ? 'daily' : 'weekly',
      priority: category === 'All' ? '0.9' : '0.8',
    })),
    ...MOVIE_IDS.map((imdbId) => ({
      loc: `${baseUrl}/?movie=${encodeURIComponent(imdbId)}`,
      changefreq: 'weekly',
      priority: '0.8',
    })),
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      (entry) =>
        `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
    ),
    '</urlset>',
  ].join('\n');

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.end(xml);
}
