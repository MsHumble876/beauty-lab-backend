const nodemailer = require("nodemailer");
const env = require("../config/env");

const transporter =
  env.SMTP_HOST && env.SMTP_USER
    ? nodemailer.createTransport({
        host: env.SMTP_HOST,
        port: env.SMTP_PORT,
        secure: env.SMTP_PORT === 465,
        auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
      })
    : null;

async function sendMail({ to, subject, html }) {
  if (!transporter) {
    console.log("⚠️ Mail not configured. Skipping email:", { to, subject });
    return;
  }

  await transporter.sendMail({
    from: env.MAIL_FROM,
    to,
    subject,
    html,
  });
}

module.exports = { sendMail };
