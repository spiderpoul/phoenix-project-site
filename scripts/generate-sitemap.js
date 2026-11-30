const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const { loadEnvConfig } = require('@next/env');

loadEnvConfig(process.cwd());
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (
  basePath ? 'https://julia-uvarova.ru' : 'https://phoenix-book.julia-uvarova.ru'
);
const baseUrl = new URL(basePath || '/', siteUrl).href.replace(/\/$/, '');
const heroesDir = path.join(process.cwd(), 'content', 'heroes');
const publicDir = path.join(process.cwd(), 'public');

const files = fs.readdirSync(heroesDir).filter((file) => file.endsWith('.md'));
const getSlugFromFile = (file) => path.basename(file, path.extname(file));
const heroes = files
  .map((file) => {
    const fullPath = path.join(heroesDir, file);
    const { data } = matter(fs.readFileSync(fullPath, 'utf8'));
    return data.published === false ? null : data.slug || getSlugFromFile(file);
  })
  .filter(Boolean);

const urls = [
  `${baseUrl}/`,
  ...heroes.map((slug) => `${baseUrl}/heroes/${slug}/`)
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((url) => `  <url><loc>${url}</loc></url>`)
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap);
fs.writeFileSync(
  path.join(publicDir, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`
);

console.log('Generated sitemap and robots.txt');
