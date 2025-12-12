import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || "587"),
  secure: false,
  auth: {
    user: 'omidalbara1515@gmail.com',
    pass: 'mfol emtx tjuw nkgg',
  },
});
