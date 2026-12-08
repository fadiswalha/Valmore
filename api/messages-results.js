// Returns website form messages for the passcode holder. With {url}, returns one item including its attached file.
const crypto = require('crypto');
const { list, get } = require('@vercel/blob');
const HASH = 'dd8c5cecd037abe7080ef8d07316f6cdf1bf8d58deb748b24160e1746625c949';

async function readBlob(pathname, url) {
  for (const access of ['private', 'public']) {
    try { const r = await get(pathname, { access, useCache: false }); if (r && r.stream) return JSON.parse(await new Response(r.stream).text()); } catch (e) { /* try next */ }
  }
  const r = await fetch(url); if (r.ok) return r.json();
  return null;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }
  let body = req.body; try { if (typeof body === 'string') body = JSON.parse(body); } catch (e) { body = {}; }
  const given = crypto.createHash('sha256').update(String((body && body.passcode) || '')).digest('hex');
  if (!crypto.timingSafeEqual(Buffer.from(given), Buffer.from(HASH))) { await new Promise(r => setTimeout(r, 800)); return res.status(401).json({ ok: false, error: 'Wrong passcode' }); }
  try {
    if (body.url) {
      const u = String(body.url);
      const m = u.match(/^https:\/\/[a-z0-9.-]+\.blob\.vercel-storage\.com\/(messages\/.+)$/i);
      if (!m) return res.status(400).json({ ok: false, error: 'Invalid item' });
      const d = await readBlob(decodeURIComponent(m[1]), u);
      return res.status(200).json({ ok: true, file: d && d.file || null });
    }
    const blobs = []; let cursor;
    do { const r = await list({ prefix: 'messages/', cursor, limit: 1000 }); blobs.push(...r.blobs); cursor = r.hasMore ? r.cursor : undefined; } while (cursor);
    const items = (await Promise.all(blobs.map(async b => {
      const d = await readBlob(b.pathname, b.url); if (!d) return null;
      d._url = b.url; if (d.file) { d.file = { name: d.file.name }; d.has_file = true; } return d;
    }))).filter(Boolean);
    items.sort((a, b) => String(b.received_at).localeCompare(String(a.received_at)));
    return res.status(200).json({ ok: true, items });
  } catch (e) { console.error('messages-results failed', e && e.message); return res.status(500).json({ ok: false, error: 'Could not read messages' }); }
};
