// POST /api/send — emails a website form submission through Resend (https://resend.com).
//
// The recipient is chosen here from the form's id, never by the page, so this can't be used to mail anyone else.
// Environment variables (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY  required — Resend API key with "sending" access
//   MAIL_FROM       required — e.g. "Afro's Website <website@afroschicken.co.za>" (domain must be verified in Resend)
//   MAIL_TO_OVERRIDE optional — send every form here instead (for testing before the domain is verified)

const FORMS = {
  feedback:    { to: 'info@afroschicken.co.za',        title: 'Store feedback' },
  contact:     { to: 'info@afroschicken.co.za',        title: 'Contact form' },
  functions:   { to: 'functions@afroschicken.co.za',   title: 'Function enquiry' },
  franchising: { to: 'franchising@afroschicken.co.za', title: 'Franchise enquiry' },
  careers:     { to: 'info@afroschicken.co.za',        title: 'Job application' },
};

// Field name → label, in the order they appear in the email
const LABELS = {
  name: 'Name', email: 'Email', phone: 'Phone',
  store: 'Store', visit: 'Date of visit', rating: 'Rating',
  topic: 'Topic', shop: 'Shop',
  date: 'Event date', type: 'Type of function', guests: 'Number of guests',
  format: 'Shop format', area: 'Preferred area',
  role: 'Role',
  feedback: 'Feedback', message: 'Message',
};

const CV_MAX_BYTES = 3 * 1024 * 1024;
const CV_TYPES = /\.(pdf|docx?)$/i;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clean = (v, max = 5000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function subjectFor(form, d) {
  const who = d.name || d.email;
  switch (form) {
    case 'feedback':    return `Store feedback${d.store ? ` — ${d.store}` : ''}${d.rating ? ` (${d.rating}/5)` : ''} from ${who}`;
    case 'contact':     return `${d.topic || 'Message'}${d.shop && d.shop !== 'Not shop-specific' ? ` — ${d.shop}` : ''} from ${who}`;
    case 'functions':   return `Function enquiry: ${d.type || 'event'}${d.date ? ` on ${d.date}` : ''} — ${who}`;
    case 'franchising': return `Franchise enquiry${d.area ? ` — ${d.area}` : ''} from ${who}`;
    case 'careers':     return `Job application: ${d.role || 'role not given'} — ${who}`;
  }
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed' }); }

  const body = typeof req.body === 'object' && req.body ? req.body : {};
  const cfg = FORMS[body.form];
  if (!cfg) return res.status(400).json({ error: 'Unknown form.' });

  // Honeypot: real visitors never see or fill this field — pretend success so bots learn nothing
  if (clean(body.website)) return res.status(200).json({ ok: true });

  const d = {};
  for (const key of Object.keys(LABELS)) d[key] = clean(body[key]);
  if (!d.name) return res.status(400).json({ error: 'Please add your name.' });
  if (!EMAIL_RE.test(d.email)) return res.status(400).json({ error: 'Please add a valid email address.' });

  const attachments = [];
  if (body.form === 'careers' && body.cv && body.cv.content) {
    const filename = clean(body.cv.filename, 200).replace(/[^\w.\- ]+/g, '_') || 'cv';
    const content = String(body.cv.content);
    if (!CV_TYPES.test(filename)) return res.status(400).json({ error: 'Please upload your CV as a PDF or Word document.' });
    if (Buffer.byteLength(content, 'base64') > CV_MAX_BYTES) return res.status(400).json({ error: 'Your CV is too big — the limit is 3 MB.' });
    attachments.push({ filename, content });
  }

  const { RESEND_API_KEY, MAIL_FROM, MAIL_TO_OVERRIDE } = process.env;
  if (!RESEND_API_KEY || !MAIL_FROM) {
    console.error('api/send: RESEND_API_KEY or MAIL_FROM is not set');
    return res.status(500).json({ error: 'Sorry — the form isn’t set up yet. Please email us instead.' });
  }

  const rows = Object.entries(LABELS).filter(([k]) => d[k]);
  if (attachments.length) rows.push(['cv', 'CV']);
  const value = (k) => (k === 'cv' ? `${attachments[0].filename} (attached)` : k === 'rating' ? `${d.rating} / 5` : d[k]);
  const html = `<h2 style="font-family:Arial,sans-serif">${esc(cfg.title)}</h2>
<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows.map(([k, label]) =>
    `<tr><th style="text-align:left;vertical-align:top;padding:6px 16px 6px 0;white-space:nowrap">${esc(label)}</th><td style="padding:6px 0;white-space:pre-wrap">${esc(value(k))}</td></tr>`).join('')}</table>
<p style="font-family:Arial,sans-serif;font-size:12px;color:#777">Sent from the ${esc(cfg.title.toLowerCase())} form on afroschicken.co.za. Reply to this email to answer ${esc(d.name)} directly.</p>`;
  const text = `${cfg.title}\n\n${rows.map(([k, label]) => `${label}: ${value(k)}`).join('\n')}\n`;

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: MAIL_FROM,
      to: [MAIL_TO_OVERRIDE || cfg.to],
      reply_to: d.email,
      subject: subjectFor(body.form, d).slice(0, 250),
      html, text, attachments,
    }),
  });
  if (!r.ok) {
    console.error('api/send: Resend error', r.status, await r.text());
    return res.status(502).json({ error: 'Sorry — we couldn’t send that just now. Please try again or email us.' });
  }
  return res.status(200).json({ ok: true });
};
