import Mailgen from "mailgen";
import nodemailer from "nodemailer";

// Function to send email
const sendMail = async (options) => {
  const mailGenerator = new Mailgen({
    theme: "default",
    product: {
      name: "Project Management App",
      link: "https://projectmanager.com/",
    },
  });
  const emailTextual = mailGenerator.generate(options.mailgenContent);
  const emailHtml = mailGenerator.generate(options.mailgenContent);

  const transporter = nodemailer.createTransport({
    host: process.env.MAILTRAP_SMTP_HOST,
    port: process.env.MAILTRAP_SMTP_PORT,
    auth: {
      user: process.env.MAILTRAP_SMTP_USER,
      pass: process.env.MAILTRAP_SMTP_PASS,
    },
  });

  // Send the email
  const mail = {
    from: "Project Management App",
    to: options.email,
    subject: options.subject,
    text: emailTextual,
    html: emailHtml,
  };
  try {
    await transporter.sendMail(mail);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

const emailVerificationGenerator = (username, verificationUrl) => {
  return {
    body: {
      name: username,
      intro:
        "Welcome to our Project Management App! We're very excited to have you on board.",
      action: {
        instructions:
          "To get started with your account, please click the button below to verify your email address:",
        button: {
          color: "#22BC66",
          text: "Verify your email",
          link: verificationUrl,
        },
      },
      outro:
        "If you are having trouble with the button above, copy and paste the URL below into your web browser:",
      link: verificationUrl,
      copyright: `Copyright © ${new Date().getFullYear()} Mailgen. All rights reserved.`,
    },
  };
};

const forgotPasswordMailGenerator = (username, passwordResetUrl) => {
  return {
    body: {
      name: username,
      intro:
        "we got a request to reset your password. Click the button below to reset it.",
      action: {
        instructions: "To reset your password, please click the button below:",
        button: {
          color: "#FF4136",
          text: "reset your password",
          link: passwordResetUrl,
        },
      },
      outro:
        "If you did not sign up for this account, please ignore this email.",
    },
  };
};

export { emailVerificationGenerator, forgotPasswordMailGenerator, sendMail };
