import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';

// Configure your Gmail credentials here
const EMAIL_USER = process.env.GMAIL_USER || '';
const EMAIL_PASSWORD = process.env.GMAIL_PASSWORD || '';
const RECIPIENT_EMAIL = process.env.RECIPIENT_EMAIL || '';

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASSWORD,
  },
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate environment variables
    if (!EMAIL_USER || !EMAIL_PASSWORD || !RECIPIENT_EMAIL) {
      console.error('Missing email configuration');
      return NextResponse.json(
        { error: 'Email service not configured' },
        { status: 500 }
      );
    }

    // Email content for you (admin)
    const adminMailOptions = {
      from: EMAIL_USER,
      to: RECIPIENT_EMAIL,
      subject: `New Booking Request from ${name}`,
      html: `
        <h2>New Strategy Call Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Project Details:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p><small>Reply to ${email} to confirm the call</small></p>
      `,
    };

    // Confirmation email for user
    const userMailOptions = {
      from: EMAIL_USER,
      to: email,
      subject: 'Your Strategy Call Request - Received',
      html: `
        <h2>Thank you for scheduling!</h2>
        <p>Hi ${name},</p>
        <p>I've received your booking request. I'll review your project details and get back to you within 24 hours to confirm the time for our call.</p>
        <p><strong>What to expect:</strong></p>
        <ul>
          <li>30-minute strategy call</li>
          <li>Discussion of your project goals</li>
          <li>Recommendations for your MVP</li>
          <li>No obligation or sales pitch</li>
        </ul>
        <p>Looking forward to speaking with you!</p>
        <p>Best regards,<br>SoftwareCo</p>
      `,
    };

    // Send both emails
    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(userMailOptions);

    return NextResponse.json(
      { message: 'Booking request sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send booking request' },
      { status: 500 }
    );
  }
}
