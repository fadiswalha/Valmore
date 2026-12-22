// Saves a website form (contact, careers, newsletter) to Vercel Blob storage.
const { put } = require('@vercel/blob');
const KINDS = ['contact', 'careers', 'newsletter', 'chat'];
function slug(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'message'; }

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }
  let body = req.body;
  try { if (typeof body === 'string') body = JSON.parse(body); } catch (e) { return res.status(400).json({ ok: false, error: 'Invalid data' }); }
  if (!body || typeof body !== 'object') return res.status(400).json({ ok: false, error: 'Invalid data' });
  if (body._honey) return res.status(200).json({ ok: true });
  const kind = String(body.kind || '');
  if (!KINDS.includes(kind)) return res.status(400).json({ ok: false, error: 'Unknown form' });
  const fields = {};
  for (const [k, v] of Object.entries(body.fields || {})) {
    if (k.startsWith('_') || typeof v !== 'string') continue;
    fields[k.slice(0, 40)] = v.slice(0, 5000);
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fields.email || '')) return res.status(400).json({ ok: false, error: 'Email is required' });
  const record = { kind, lang: body.lang === 'ar' ? 'ar' : 'en', page: String(body.page || '').slice(0, 200), fields, received_at: new Date().toISOString() };
  if (kind === 'careers' && body.file && typeof body.file.data === 'string') {
    if (body.file.data.length > 4200000) return res.status(413).json({ ok: false, error: 'File too large' });
    record.file = { name: String(body.file.name || 'cv.pdf').slice(0, 120), type: 'application/pdf', data: body.file.data };
  }
  const path = 'messages/' + kind + '/' + record.received_at.replace(/[:.]/g, '-') + '-' + slug(fields.name || fields.email) + '.json';
  let last;
  for (const access of ['private', 'public']) {
    try { await put(path, JSON.stringify(record), { access, contentType: 'application/json', addRandomSuffix: true }); return res.status(200).json({ ok: true }); }
    catch (e) { last = e; }
  }
  console.error('form-submit failed', last && last.message);
  return res.status(500).json({ ok: false, error: 'Could not save' });
};
