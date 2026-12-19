const env = require("../config/env");
const nodemailer = require("nodemailer");

// sendEmail(to, subject, text)                      -> plain text (password reset etc.)
// sendEmail(to, subject, text, { html, fromName })  -> with an HTML body and a custom sender name
const sendEmail = async (to, subject, text, opts = {}) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: env.mailer.username,
      pass: env.mailer.password,
      type: "Custom",
    },
  });

  await transporter.sendMail({
    from: `"${opts.fromName || "Reset Password"}" <${env.mailer.from}>`,
    to,
    subject,
    text,
    ...(opts.html ? { html: opts.html } : {}),
  });
};

module.exports = sendEmail;
