export default function handler(_req, res) {
  const prodHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const baseUrl =
    process.env.VITE_SITE_URL?.replace(/\/$/, '') ||
    (prodHost ? `https://${prodHost.replace(/^https?:\/\//, '').replace(/\/$/, '')}` : null) ||
    'https://voriflix.vercel.app';

  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    '',
  ].join('\n');

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.end(body);
}
