import path from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
if (existsSync(path.join(root, '.env'))) process.loadEnvFile(path.join(root, '.env'));

// Loaded after .env, because these files read the settings
const { default: express } = await import('express');
const { site, plans, regions } = await import('./config/site.js');
const { mailReady, sendEnquiry } = await import('./mailer.js');

const app = express();
const port = Number(process.env.PORT) || 3000;
const contactTo = process.env.CONTACT_TO || site.email;

app.set('view engine', 'ejs');
app.set('views', path.join(root, 'views'));
app.set('trust proxy', process.env.TRUST_PROXY === '1' ? 1 : false);
app.disable('x-powered-by');

app.use((req, res, next) => {
  res.set({
    'Content-Security-Policy': [
      "default-src 'self'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "script-src 'self' 'unsafe-inline'",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data:",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
    ].join('; '),
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  });
  next();
});

app.use(express.static(path.join(root, 'public'), { maxAge: '1h' }));

app.get('/', (req, res) => {
  res.render('index', { site, plans, regions, contactTo, year: new Date().getFullYear() });
});

app.get('/healthz', (req, res) => res.json({ ok: true }));

// ---- Contact form ----

// At most 5 messages from one visitor in 15 minutes
const WINDOW = 15 * 60 * 1000;
const LIMIT = 5;
const visits = new Map();
setInterval(() => {
  const now = Date.now();
  for (const [ip, v] of visits) if (now > v.until) visits.delete(ip);
}, WINDOW).unref();

function limit(req, res, next) {
  const now = Date.now();
  let v = visits.get(req.ip);
  if (!v || now > v.until) visits.set(req.ip, (v = { count: 0, until: now + WINDOW }));
  if (++v.count > LIMIT) {
    return res.status(429).json({ ok: false, error: 'Too many messages. Please try again after some time.' });
  }
  next();
}

const line = (value, max) =>
  String(value ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);

app.post('/api/contact', limit, express.json({ limit: '20kb' }), async (req, res) => {
  const b = req.body ?? {};

  // Hidden field that only spam bots fill in
  if (b.website) return res.json({ ok: true });

  const first = line(b.first, 80);
  const last = line(b.last, 80);
  const d = {
    name: `${first} ${last}`,
    email: line(b.email, 200),
    phone: line(b.phone, 40),
    region: line(b.region, 40),
    message: String(b.message ?? '').trim().slice(0, 5000),
  };

  if (!first || !last || !d.message || !regions.includes(d.region) || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(d.email)) {
    return res.status(400).json({ ok: false, error: 'Please check the form and try again.' });
  }
  if (!mailReady) {
    console.error('Contact form: SMTP settings are missing in .env, so the message was not sent.');
    return res.status(503).json({ ok: false, error: 'Mail is not set up yet.' });
  }

  try {
    await sendEnquiry(contactTo, d);
    res.json({ ok: true });
  } catch (err) {
    console.error('Contact form: could not send the message.', err.message);
    res.status(502).json({ ok: false, error: 'The message could not be sent.' });
  }
});

app.use((req, res) => res.status(404).render('404', { site }));

app.use((err, req, res, next) => {
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);
  if (res.headersSent) return next(err);
  if (req.path.startsWith('/api/')) return res.status(status).json({ ok: false, error: 'Something went wrong.' });
  res.status(status).send('Something went wrong. Please try again.');
});

const server = app.listen(port, (err) => {
  if (err) {
    console.error(`Could not start on port ${port}: ${err.message}`);
    process.exit(1);
  }
  console.log(`iCoFyz.ai is running on http://localhost:${port}`);
  if (!mailReady) console.warn('Contact form is not sending yet: add your SMTP settings to .env');
});

for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close(() => process.exit(0)));
