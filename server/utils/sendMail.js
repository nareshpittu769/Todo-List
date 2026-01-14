import nodemailer from "nodemailer";

// 1. Create a transporter(to sent mail). Use SMTP or another supported transport.
// 2. Compose a message. Define sender, recipient(s), subject, and content.
// 3.Send it with transporter.sendMail().
export const sentMail = async (to, subject, html) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  return transporter.sendMail({ to, subject, html });
};
