// POST /api/send — emails a website form submission through Resend (https://resend.com).
//
// The recipient is chosen here from the form's id, never by the page, so this can't be used to mail anyone else.
// Environment variables (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY  required — Resend API key with "sending" access
//   MAIL_FROM       required — e.g. "Afro's Website <website@afroschicken.co.za>" (domain must be verified in Resend)
//   MAIL_TO_OVERRIDE optional — send every form here instead (for testing before the domain is verified)

const FORMS = {
  feedback: { to: 'info@afroschicken.co.za', title: 'Store feedback' },
  contact: { to: 'info@afroschicken.co.za', title: 'Contact form' },
  functions: { to: 'functions@afroschicken.co.za', title: 'Function enquiry' },
  franchising: { to: 'franchising@afroschicken.co.za', title: 'Franchise enquiry' },
  careers: { to: 'info@afroschicken.co.za', title: 'Job application' },
};
type FormId = keyof typeof FORMS;

// Field name → label, in the order they appear in the email
const LABELS = {
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  store: 'Store',
  visit: 'Date of visit',
  rating: 'Rating',
  topic: 'Topic',
  shop: 'Shop',
  date: 'Event date',
  type: 'Type of function',
  guests: 'Number of guests',
  format: 'Shop format',
  area: 'Preferred area',
  role: 'Role',
  feedback: 'Feedback',
  message: 'Message',
};
type Fields = Record<keyof typeof LABELS, string>;
const FIELD_NAMES = Object.keys(LABELS) as (keyof Fields)[];

const CV_MAX_BYTES = 3 * 1024 * 1024;
const CV_TYPES = /\.(pdf|docx?)$/i;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ESCAPES[c]);
const clean = (value: unknown, max = 5000) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const fail = (status: number, error: string) => Response.json({ error }, { status });

function subjectFor(form: FormId, d: Fields) {
  const who = d.name || d.email;
  switch (form) {
    case 'feedback':
      return `Store feedback${d.store ? ` — ${d.store}` : ''}${d.rating ? ` (${d.rating}/5)` : ''} from ${who}`;
    case 'contact':
      return `${d.topic || 'Message'}${d.shop && d.shop !== 'Not shop-specific' ? ` — ${d.shop}` : ''} from ${who}`;
    case 'functions':
      return `Function enquiry: ${d.type || 'event'}${d.date ? ` on ${d.date}` : ''} — ${who}`;
    case 'franchising':
      return `Franchise enquiry${d.area ? ` — ${d.area}` : ''} from ${who}`;
    case 'careers':
      return `Job application: ${d.role || 'role not given'} — ${who}`;
  }
}

export function GET() {
  return Response.json({ error: 'Method not allowed' }, { status: 405, headers: { Allow: 'POST' } });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) ?? {};
  if (!Object.hasOwn(FORMS, body.form)) return fail(400, 'Unknown form.');
  const form = body.form as FormId;
  const { to, title } = FORMS[form];

  // Honeypot: real visitors never see or fill this field — pretend success so bots learn nothing
  if (clean(body.website)) return Response.json({ ok: true });

  const d = Object.fromEntries(FIELD_NAMES.map((name) => [name, clean(body[name])])) as Fields;
  // Date pickers send YYYY-MM-DD; show it as e.g. "30 December 2026" in the email
  if (/^\d{4}-\d{2}-\d{2}$/.test(d.date)) {
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Johannesburg' }); // YYYY-MM-DD, SA time
    if (d.date < today) return fail(400, 'Please choose an event date from today onwards.');
    d.date = new Date(`${d.date}T12:00:00Z`).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  }
  if (!d.name) return fail(400, 'Please add your name.');
  if (!EMAIL_RE.test(d.email)) return fail(400, 'Please add a valid email address.');

  const attachments: { filename: string; content: string }[] = [];
  if (form === 'careers' && body.cv?.content) {
    const filename = clean(body.cv.filename, 200).replace(/[^\w.\- ]+/g, '_') || 'cv';
    const content = String(body.cv.content);
    if (!CV_TYPES.test(filename)) return fail(400, 'Please upload your CV as a PDF or Word document.');
    if (Buffer.byteLength(content, 'base64') > CV_MAX_BYTES)
      return fail(400, 'Your CV is too big — the limit is 3 MB.');
    attachments.push({ filename, content });
  }

  const { RESEND_API_KEY, MAIL_FROM, MAIL_TO_OVERRIDE } = process.env;
  if (!RESEND_API_KEY || !MAIL_FROM) {
    console.error('api/send: RESEND_API_KEY or MAIL_FROM is not set');
    return fail(500, 'Sorry — the form isn’t set up yet. Please email us instead.');
  }

  const rows = FIELD_NAMES.filter((name) => d[name]).map((name) => [
    LABELS[name],
    name === 'rating' ? `${d.rating} / 5` : d[name],
  ]);
  if (attachments.length) rows.push(['CV', `${attachments[0].filename} (attached)`]);
  const html = `<h2 style="font-family:Arial,sans-serif">${esc(title)}</h2>
<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(
      ([label, value]) =>
        `<tr><th style="text-align:left;vertical-align:top;padding:6px 16px 6px 0;white-space:nowrap">${esc(label)}</th><td style="padding:6px 0;white-space:pre-wrap">${esc(value)}</td></tr>`,
    )
    .join('')}</table>
<p style="font-family:Arial,sans-serif;font-size:12px;color:#777">Sent from the ${esc(title.toLowerCase())} form on afroschicken.co.za. Reply to this email to answer ${esc(d.name)} directly.</p>`;
  const text = `${title}\n\n${rows.map(([label, value]) => `${label}: ${value}`).join('\n')}\n`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: MAIL_FROM,
      to: [MAIL_TO_OVERRIDE || to],
      reply_to: d.email,
      subject: subjectFor(form, d).slice(0, 250),
      html,
      text,
      attachments,
    }),
  });
  if (!res.ok) {
    console.error('api/send: Resend error', res.status, await res.text());
    return fail(502, 'Sorry — we couldn’t send that just now. Please try again or email us.');
  }
  return Response.json({ ok: true });
}
