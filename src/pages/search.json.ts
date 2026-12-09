import { getPublishedPosts, postUrl } from '../lib/posts';
import { getCategory } from '../data/categories';
import { CODE_SETS, setUrl } from '../data/error-codes';

export async function GET() {
  const posts = await getPublishedPosts();
  const items = posts.map((p) => {
    const cat = getCategory(p.data.category)?.name ?? '';
    return {
      t: p.data.title,
      d: p.data.description,
      u: postUrl(p),
      c: cat,
      k: [p.data.title, p.data.description, cat, p.data.subcategory, ...p.data.tags].join(' ').toLowerCase(),
    };
  });
  // Error code lists: searchable by brand, appliance and any code on the page
  for (const s of CODE_SETS) {
    items.push({ t: s.title, d: s.description, u: setUrl(s), c: 'Error codes',
      k: [s.title, 'error code', s.brand, s.appliance, ...s.codes.flatMap((c) => [...c.codes, c.name])].join(' ').toLowerCase() });
  }
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
}
