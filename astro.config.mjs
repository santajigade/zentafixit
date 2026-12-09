import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import rehypeInlineSvg from './src/lib/rehype-inline-svg.mjs';

const SITE = 'https://zentafixit.com';

// lastmod for each guide = updatedDate, else reviewedDate, else pubDate.
// Lets Google see which pages changed without manual "Request indexing".
const lastmod = {};
for (const f of readdirSync('./src/content/blog').filter((f) => f.endsWith('.md'))) {
  const fm = readFileSync(`./src/content/blog/${f}`, 'utf8').split('\n---')[0];
  const get = (k) => (fm.match(new RegExp(`^${k}:\\s*(\\S+)`, 'm')) || [])[1];
  const cat = get('category');
  const date = get('updatedDate') || get('reviewedDate') || get('pubDate');
  if (cat && date) lastmod[`${SITE}/${cat}/${f.replace(/\.md$/, '')}/`] = new Date(date).toISOString();
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      serialize(item) {
        if (lastmod[item.url]) item.lastmod = lastmod[item.url];
        return item;
      },
    }),
  ],
  markdown: { rehypePlugins: [rehypeInlineSvg] },
  build: { format: 'directory' },
});
