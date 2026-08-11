const nodemailer = require("nodemailer");

/**
 * Sends an email using SMTP credentials from .env
 * Fails gracefully (logs error) in dev if SMTP is not configured,
 * so it never blocks core auth flows during local development.
 */
const sendEmail = async ({ to, subject, html }) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || "Knowledge Vault <no-reply@knowledgevault.com>",
      to,
      subject,
      html,
    });

    console.log(`📧 Email sent to ${to}`);
  } catch (error) {
    console.error("❌ Email send failed:", error.message);
    // In local/dev mode we don't want a broken SMTP config to crash the auth flow
  }
};

module.exports = sendEmail;
