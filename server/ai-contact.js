// Contact form of the iCoFyz.ai page: checks the message and emails it to CONTACT_TO.
import nodemailer from 'nodemailer';
import rateLimit from 'express-rate-limit';

const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
const smtpPort = Number(process.env.SMTP_PORT) || 587;
const contactTo = process.env.CONTACT_TO || 'contactus@icofyz.com';
// Keep this list the same as the Region options in ai.html
const regions = ['India', 'US', 'UK', 'Other'];

const transport = SMTP_HOST && SMTP_USER && SMTP_PASS
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: smtpPort,
      secure: smtpPort === 465,
      requireTLS: smtpPort !== 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    })
  : null;

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages. Please try again after some time.' },
});

const line = (value, max) =>
  String(value ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);

export function addAiContact(app) {
  if (!transport) console.warn('iCoFyz.ai contact form is not sending yet: add the SMTP settings.');

  app.post('/api/ai/contact', limiter, async (q, s) => {
    const b = q.body ?? {};
    if (b.website) return s.json({ ok: true }); // hidden field that only spam bots fill in

    const first = line(b.first, 80);
    const last = line(b.last, 80);
    const email = line(b.email, 200);
    const phone = line(b.phone, 40);
    const region = line(b.region, 40);
    const message = String(b.message ?? '').trim().slice(0, 5000);

    if (!first || !last || !message || !regions.includes(region) || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
      return s.status(400).json({ error: 'Please check the form and try again.' });
    }
    if (!transport) return s.status(503).json({ error: 'Mail is not set up yet.' });

    const name = `${first} ${last}`;
    try {
      await transport.sendMail({
        from: { name: 'iCoFyz.ai website', address: process.env.SMTP_FROM || SMTP_USER },
        to: contactTo,
        replyTo: { name, address: email },
        subject: `Website enquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not given'}\nRegion: ${region}\n\n${message}`,
      });
      s.json({ ok: true });
    } catch (err) {
      console.error('iCoFyz.ai contact form: could not send the message.', err.message);
      s.status(502).json({ error: 'The message could not be sent.' });
    }
  });
}
