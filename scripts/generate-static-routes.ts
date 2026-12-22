import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { insightsData } from '../src/data/insights';
import { projectsData } from '../src/data/projects';

const routes = [
  ...projectsData.map((project) => `/projects/${project.slug}`),
  ...insightsData.map((article) => `/insights/${article.slug}`),
];

const outputDirectory = path.resolve('dist');
const indexHtml = await readFile(path.join(outputDirectory, 'index.html'), 'utf8');
const sitemap = await readFile(path.resolve('public/sitemap.xml'), 'utf8');
const robots = await readFile(path.resolve('public/robots.txt'), 'utf8');
const expectedPaths = ['/', ...routes].sort();
const sitemapPaths = [...sitemap.matchAll(/<loc>https:\/\/humxajamil\.me(\/[^<]*)?<\/loc>/g)]
  .map((match) => match[1] || '/')
  .sort();

if (JSON.stringify(sitemapPaths) !== JSON.stringify(expectedPaths)) {
  throw new Error('Sitemap URLs do not match the published project and insight routes.');
}

if (!robots.includes('Sitemap: https://humxajamil.me/sitemap.xml')) {
  throw new Error('robots.txt must reference the production sitemap URL.');
}

for (const route of routes) {
  const routeDirectory = path.join(outputDirectory, route.slice(1));
  await mkdir(routeDirectory, { recursive: true });
  await writeFile(path.join(routeDirectory, 'index.html'), indexHtml);
}

console.log(`Generated ${routes.length} static route entry points.`);
