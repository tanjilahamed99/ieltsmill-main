const env = require("../config/env");
const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, text) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: env.mailer.username,
            pass: env.mailer.password,
            type: "Custom",
        },
    });

    await transporter.sendMail({
        from: `"Reset Password" <${env.mailer.from}>`,
        to,
        subject,
        text,
    });
    
};

module.exports = sendEmail;
