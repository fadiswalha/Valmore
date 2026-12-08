// Returns all founder questionnaire submissions, for the passcode holder only.
const crypto = require('crypto');
const { list, get } = require('@vercel/blob');
const HASH = 'dd8c5cecd037abe7080ef8d07316f6cdf1bf8d58deb748b24160e1746625c949';

async function readBlob(b) {
  for (const access of ['private', 'public']) {
    try {
      const r = await get(b.pathname, { access, useCache: false });
      if (r && r.stream) return JSON.parse(await new Response(r.stream).text());
    } catch (e) { /* try the other access mode */ }
  }
  const r = await fetch(b.url); if (r.ok) return r.json();
  return null;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }
  let body = req.body; try { if (typeof body === 'string') body = JSON.parse(body); } catch (e) { body = {}; }
  const given = crypto.createHash('sha256').update(String((body && body.passcode) || '')).digest('hex');
  if (!crypto.timingSafeEqual(Buffer.from(given), Buffer.from(HASH))) {
    await new Promise(r => setTimeout(r, 800));
    return res.status(401).json({ ok: false, error: 'Wrong passcode' });
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.BLOB_STORE_ID) return res.status(503).json({ ok: false, error: 'Storage is not connected yet' });
  try {
    const blobs = []; let cursor;
    do { const r = await list({ prefix: 'founders/', cursor, limit: 1000 }); blobs.push(...r.blobs); cursor = r.hasMore ? r.cursor : undefined; } while (cursor);
    const items = (await Promise.all(blobs.map(async b => { const d = await readBlob(b); if (d) d._url = b.url; return d; }))).filter(Boolean);
    items.sort((a, b) => String(b.received_at).localeCompare(String(a.received_at)));
    return res.status(200).json({ ok: true, items });
  } catch (e) {
    console.error('founders-results failed', e && e.message);
    return res.status(500).json({ ok: false, error: 'Could not read submissions' });
  }
};
