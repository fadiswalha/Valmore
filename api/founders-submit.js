// Saves one founder questionnaire submission to Vercel Blob storage.
const { put } = require('@vercel/blob');

function slug(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'founder'; }

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false, error: 'Method not allowed' }); }
  let body = req.body;
  try { if (typeof body === 'string') body = JSON.parse(body); } catch (e) { return res.status(400).json({ ok: false, error: 'Invalid data' }); }
  if (!body || typeof body !== 'object') return res.status(400).json({ ok: false, error: 'Invalid data' });
  if (body._honey) return res.status(200).json({ ok: true });
  const name = String(body.name || '').trim();
  if (!name || name.length > 120) return res.status(400).json({ ok: false, error: 'Name is required' });
  if (!Array.isArray(body.services) || body.services.length > 60) return res.status(400).json({ ok: false, error: 'Invalid services' });
  const record = { ...body, name, received_at: new Date().toISOString() };
  delete record._honey;
  const data = JSON.stringify(record);
  if (data.length > 400000) return res.status(413).json({ ok: false, error: 'Too large' });
  const path = 'founders/' + record.received_at.replace(/[:.]/g, '-') + '-' + slug(name) + '.json';
  let last;
  for (const access of ['private', 'public']) {
    try {
      await put(path, data, { access, contentType: 'application/json', addRandomSuffix: true });
      return res.status(200).json({ ok: true });
    } catch (e) { last = e; }
  }
  console.error('founders-submit failed', last && last.message);
  return res.status(500).json({ ok: false, error: 'Could not save' });
};
