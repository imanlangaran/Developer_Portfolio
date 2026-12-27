import { readFileSync, writeFileSync, rmSync } from 'node:fs';

// Keep canonical links pointed at production and let crawlers read noindex.
for (const page of ['dist/index.html', 'dist/404.html']) {
  const html = readFileSync(page, 'utf8');
  const robots = /<meta name="robots"[^>]*>/;
  if (!robots.test(html)) throw new Error(`Missing robots tag in ${page}`);
  writeFileSync(page, html.replace(robots, '<meta name="robots" content="noindex, nofollow" />'));
}
for (const file of ['sitemap.xml', 'robots.txt']) {
  rmSync(`dist/${file}`, { force: true });
}
writeFileSync('dist/.nojekyll', '');
