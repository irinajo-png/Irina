import nodemailer from 'nodemailer';

function getTransporter() {
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (!emailUser || !emailPass) {
    return null;
  }

  const placeholderValues = ['your-gmail-address@gmail.com', 'your-gmail-app-password', 'user@gmail.com', 'user123456'];
  if (placeholderValues.includes(emailUser) || placeholderValues.includes(emailPass)) {
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: emailUser,
      pass: emailPass
    }
  });
}

export async function sendReadyNotification({ to, clientName, orderTitle, orderId }) {
  const transporter = getTransporter();

  if (!transporter) {
    return;
  }

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: `Your order #${orderId} is ready`,
    text: `Hello ${clientName}, your sewing order "${orderTitle}" is ready for pickup.`
  });
}
