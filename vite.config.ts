import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const basePath = process.env.VITE_BASE_PATH || './';

  return {
    base: basePath,
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs still resolve,
      // and injects production GitHub Pages URLs into SEO artifacts on build.
      {
        name: 'github-pages-seo-and-assets',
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

          const rawSiteUrl = (process.env.VITE_SITE_URL || '').trim();
          const normalizedSiteUrl = rawSiteUrl
            ? rawSiteUrl.endsWith('/')
              ? rawSiteUrl
              : `${rawSiteUrl}/`
            : '';
          const buildDate = new Date().toISOString().slice(0, 10);

          const targetFiles = ['index.html', '404.html', 'sitemap.xml', 'robots.txt'];
          for (const fileName of targetFiles) {
            const filePath = path.resolve(distDir, fileName);
            if (!fs.existsSync(filePath)) {
              continue;
            }
            let content = fs.readFileSync(filePath, 'utf-8');
            content = content.replace(/__BUILD_DATE__/g, buildDate);

            if (normalizedSiteUrl) {
              content = content.replace(/__SITE_URL__/g, normalizedSiteUrl);
            } else if (fileName === 'robots.txt') {
              content = content.replace(/\n?Sitemap: __SITE_URL__sitemap\.xml\n?/g, '\n');
            } else {
              content = content.replace(/__SITE_URL__/g, './');
            }

            fs.writeFileSync(filePath, content, 'utf-8');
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
