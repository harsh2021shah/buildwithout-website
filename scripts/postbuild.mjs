/* Adds the files GitHub Pages needs, using the addresses in site.config.json. */
import { existsSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist', 'browser');
const { siteUrl, appUrl, appLive, web3formsAccessKey } = JSON.parse(
  readFileSync(join(root, 'site.config.json'), 'utf8'),
);

// GitHub Pages serves /404.html for unknown addresses.
renameSync(join(out, '404', 'index.html'), join(out, '404.html'));
rmSync(join(out, '404'), { recursive: true });
rmSync(join(out, 'index.csr.html'), { force: true });

const pages = readdirSync(out, { recursive: true })
  .map((file) => file.replaceAll('\\', '/'))
  .filter((file) => file === 'index.html' || file.endsWith('/index.html'))
  .map((file) => `${siteUrl}/${file.replace(/index\.html$/, '')}`)
  .sort();

writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((page) => `  <url><loc>${page}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
writeFileSync(join(out, 'CNAME'), `${new URL(siteUrl).hostname}\n`);
writeFileSync(join(out, '.nojekyll'), '');

console.log(`Ready for ${siteUrl}: ${pages.length} pages. App link: ${appLive ? appUrl : 'off'}`);
if (!web3formsAccessKey) {
  console.warn('WARNING: web3formsAccessKey is empty in site.config.json, so the forms are switched off.');
}
if (!existsSync(join(out, 'index.html'))) throw new Error('index.html is missing from the build');
