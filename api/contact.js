import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, company, budget, services, details } = req.body || {};

  if (!name?.trim() || !email?.trim() || !details?.trim()) {
    return res.status(400).json({ error: 'Please fill in all required fields.' });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    return res.status(500).json({
      error: 'Email service is not configured. Please email hr@thefiveloop.com.',
    });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.hostinger.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const servicesList = Array.isArray(services) && services.length > 0
    ? services.join(', ')
    : 'Not specified';

  try {
    await transporter.sendMail({
      from: `"FiveLoop Website" <${smtpUser}>`,
      to: process.env.CONTACT_TO_EMAIL || smtpUser,
      replyTo: email.trim(),
      subject: `New Project Inquiry from ${name.trim()}`,
      text: [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Company: ${company?.trim() || 'Not specified'}`,
        `Budget: ${budget || 'Not specified'}`,
        `Services: ${servicesList}`,
        '',
        'Project Details:',
        details.trim(),
      ].join('\n'),
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Contact form email error:', error);
    return res.status(500).json({
      error: 'Could not send message right now. Please email hr@thefiveloop.com.',
    });
  }
}
