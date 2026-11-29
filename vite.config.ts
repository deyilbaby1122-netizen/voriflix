import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function resolveDeploymentOrigin(): string | null {
  const explicit = process.env.VITE_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, '');
  }
  const prodHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (prodHost) {
    return `https://${prodHost.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  }
  const previewHost = process.env.VERCEL_URL?.trim();
  if (previewHost) {
    return `https://${previewHost.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  }
  return null;
}

export default defineConfig(() => {
  const siteOrigin = resolveDeploymentOrigin();
  const googleVerification = process.env.VITE_GOOGLE_SITE_VERIFICATION?.trim();

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'google-seo-build-enhancer',
        apply: 'build',
        transformIndexHtml(html: string): string {
          let updated = html;
          if (googleVerification) {
            updated = updated.replace(
              '</head>',
              `    <meta name="google-site-verification" content="${googleVerification.replace(/"/g, '&quot;')}" />\n  </head>`,
            );
          }
          if (siteOrigin) {
            updated = updated
              .replace(
                '</head>',
                `    <link rel="canonical" href="${siteOrigin}/" />\n    <meta property="og:url" content="${siteOrigin}/" />\n  </head>`,
              )
              .replaceAll(
                'content="/assets/aistudio/ramayana_510a1f66.png"',
                `content="${siteOrigin}/assets/aistudio/ramayana_510a1f66.png"`,
              )
              .replaceAll('"/favicon.svg"', `"${siteOrigin}/favicon.svg"`);
          }
          return updated;
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          // On Vercel builds, remove static sitemap/robots so /api/sitemap and /api/robots serve dynamic absolute URLs
          if (process.env.VERCEL === '1') {
            for (const staticFile of ['sitemap.xml', 'robots.txt']) {
              const target = path.join(distDir, staticFile);
              if (fs.existsSync(target)) {
                fs.rmSync(target, {force: true});
              }
            }
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
