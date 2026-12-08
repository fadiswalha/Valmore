// Deletes one founder questionnaire submission, for the passcode holder only.
const crypto = require('crypto');
const { del } = require('@vercel/blob');
const HASH = 'dd8c5cecd037abe7080ef8d07316f6cdf1bf8d58deb748b24160e1746625c949';

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }
  let body = req.body; try { if (typeof body === 'string') body = JSON.parse(body); } catch (e) { body = {}; }
  const given = crypto.createHash('sha256').update(String((body && body.passcode) || '')).digest('hex');
  if (!crypto.timingSafeEqual(Buffer.from(given), Buffer.from(HASH))) { await new Promise(r => setTimeout(r, 800)); return res.status(401).json({ ok: false, error: 'Wrong passcode' }); }
  const url = String((body && body.url) || '');
  if (!/^https:\/\/[a-z0-9.-]+\.blob\.vercel-storage\.com\/(founders|messages)\//i.test(url)) return res.status(400).json({ ok: false, error: 'Invalid item' });
  try { await del(url); return res.status(200).json({ ok: true }); }
  catch (e) { console.error('founders-delete failed', e && e.message); return res.status(500).json({ ok: false, error: 'Could not delete' }); }
};
