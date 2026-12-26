import nodemailer from 'nodemailer';

const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
const port = Number(process.env.SMTP_PORT) || 587;

export const mailReady = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS);

const transport = mailReady
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    })
  : null;

export async function sendEnquiry(to, d) {
  await transport.sendMail({
    from: { name: 'iCoFyz.ai website', address: process.env.SMTP_FROM || SMTP_USER },
    to,
    replyTo: { name: d.name, address: d.email },
    subject: `Website enquiry from ${d.name}`,
    text: [
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      `Phone: ${d.phone || 'Not given'}`,
      `Region: ${d.region}`,
      '',
      d.message,
    ].join('\n'),
  });
}
