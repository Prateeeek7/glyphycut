// iTunes Search relay.
// On iPhones and iPads, Apple answers itunes.apple.com/search with a redirect to musics:// (to open
// the Music app), which a web page can't follow, so Safari reports "Load failed". Asking from the
// server side gets the normal JSON. Only the search parameters the app uses are passed through.
export const config = { runtime: 'edge' };

const ALLOWED = ['term', 'media', 'entity', 'limit', 'country'];

export default async function handler(request) {
  const src = new URL(request.url).searchParams;
  const term = (src.get('term') || '').trim().slice(0, 120);
  if (!term) return json({ resultCount: 0, results: [] }, 400);
  const q = new URLSearchParams();
  for (const k of ALLOWED) if (src.get(k)) q.set(k, src.get(k).slice(0, 120));
  q.set('term', term);
  if (!/^\d{1,3}$/.test(q.get('limit') || '')) q.set('limit', '10');
  try {
    const r = await fetch(`https://itunes.apple.com/search?${q}`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15', Accept: 'application/json' },
    });
    if (!r.ok) return json({ error: `iTunes answered ${r.status}` }, 502);
    return json(await r.json(), 200, 'public, s-maxage=21600, stale-while-revalidate=86400');
  } catch (e) {
    return json({ error: 'iTunes unreachable' }, 502);
  }
}

function json(body, status = 200, cache = 'no-store') {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache, 'Access-Control-Allow-Origin': '*' },
  });
}
