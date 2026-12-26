# iCoFyz.ai website (Node.js)

Built with Node.js, Express and EJS. The contact form sends its messages by email from this server.

## Run it on your computer

You need Node.js 20.19 or newer.

1. Open a terminal in this folder and run `npm install`
2. Make a copy of `.env.example` and name it `.env`
3. Run `npm start` and open http://localhost:3000

While you are editing the server or config files, use `npm run dev`. It restarts the server on every change.

## Switch on the contact form

Fill in these lines in `.env`, then restart the server. Your email provider gives you the values.

| Setting | What to put |
| --- | --- |
| `CONTACT_TO` | Who receives the messages (already contactus@icofyz.com) |
| `SMTP_HOST` | The outgoing mail server |
| `SMTP_PORT` | 587 or 465 |
| `SMTP_USER` | The mailbox that sends the messages |
| `SMTP_PASS` | Its password. Gmail and some others need an app password |
| `SMTP_FROM` | Only if the sender address is different from `SMTP_USER` |

Until this is done, visitors see a message with a link that opens their own email app instead.

## Put it online

Use any hosting that runs Node.js. Plain HTML hosting will not work for this version.

- Build command: `npm ci --omit=dev`
- Start command: `npm start`
- Add the same settings as in `.env` on the hosting panel. Keep `.env` private.
- If the site runs behind Nginx or a hosting platform, set `TRUST_PROXY=1`
- `/healthz` replies `{"ok":true}` when the site is up

## Where things are

| File or folder | What it has |
| --- | --- |
| `config/site.js` | Plans (agents, months) and regions in the form |
| `views/partials/` | One file for each section of the page |
| `public/css/style.css` | All the styling |
| `public/js/main.js` | Animations, plan selection and the form |
| `server.js` | The web server and contact form checks |
| `mailer.js` | Sends the email |

Phone numbers and addresses are in `views/partials/contact.ejs`.
