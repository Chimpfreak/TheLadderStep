const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

// Use environment variables for SMTP
const {
  SMTP_HOST,
  SMTP_PORT,
  SMTP_AUTH_USER,
  SMTP_AUTH_PASS
} = process.env;

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: SMTP_PORT == 465, // true for 465, false for other ports
  auth: {
    user: SMTP_AUTH_USER,
    pass: SMTP_AUTH_PASS
  }
});

router.post('/', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'All fields required.' });
  }
  try {
    await transporter.sendMail({
      from: `Contact Form <${SMTP_AUTH_USER}>`,
      to: SMTP_AUTH_USER, // send to yourself
      subject: `Contact Form Submission from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
      replyTo: email
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to send email.' });
  }
});

module.exports = router;
