import nodemailer from "nodemailer";

const smtpSettings = {
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || "587"),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
};

const transporter = nodemailer.createTransport(smtpSettings);

export async function sendMagicLink(email: string, link: string) {
  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: email,
    subject: "Your Magic Link",
    html: `<p>Click <a href="${link}">here</a> to log in.</p>`,
  });
}