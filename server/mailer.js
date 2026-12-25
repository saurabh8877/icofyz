import nodemailer from 'nodemailer';

const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
const smtpPort = Number(process.env.SMTP_PORT) || 587;

export const mailReady = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS);

const transport = mailReady
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: smtpPort,
      secure: smtpPort === 465,
      requireTLS: smtpPort !== 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    })
  : null;

export async function sendEnquiry(to, details) {
  if (!transport) throw new Error('SMTP is not configured');
  await transport.sendMail({
    from: {
      name: 'iCoFyz.ai website',
      address: process.env.SMTP_FROM || SMTP_USER,
    },
    to,
    replyTo: { name: details.name, address: details.email },
    subject: `Website enquiry from ${details.name}`,
    text: [
      `Name: ${details.name}`,
      `Email: ${details.email}`,
      `Phone: ${details.phone || 'Not given'}`,
      `Region: ${details.region}`,
      '',
      details.message,
    ].join('\\n'),
  });
}
