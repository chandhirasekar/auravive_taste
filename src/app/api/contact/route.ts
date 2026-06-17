import { NextRequest } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validation
    if (!name || !email || !message) {
      return Response.json(
        { success: false, error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // SMTP Configuration
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
    const smtpSecure = process.env.SMTP_SECURE === "true";
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const contactEmail = process.env.CONTACT_EMAIL || "hello@auravive.website";

    // Detailed checks for required configuration
    if (!smtpHost || !smtpUser || !smtpPass) {
      console.warn("SMTP credentials are not configured in environment variables.");
      return Response.json(
        {
          success: false,
          error: "Mail server credentials are not configured. Please set up SMTP_HOST, SMTP_USER, and SMTP_PASS in your environment.",
        },
        { status: 501 }
      );
    }

    // Setup nodemailer transporter
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // Create a beautifully styled brand-matching HTML email body
    const mailOptions = {
      from: `"${name} (Contact Form)" <${smtpUser}>`,
      to: contactEmail,
      replyTo: email,
      subject: `New Contact Form Inquiry: ${subject || "No Subject"}`,
      text: `New Contact Form Submission from Auravive Landing Page\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject || "N/A"}\n\nMessage:\n${message}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              color: #333333;
              background-color: #f7f9f6;
              margin: 0;
              padding: 0;
            }
            .container {
              max-width: 600px;
              margin: 20px auto;
              background-color: #ffffff;
              border-radius: 16px;
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
              border: 1px solid #e2ebd5;
              overflow: hidden;
            }
            .header {
              background: linear-gradient(135deg, #15803d, #065f46);
              color: #ffffff;
              padding: 30px 20px;
              text-align: center;
            }
            .header h1 {
              margin: 0;
              font-size: 24px;
              font-weight: 700;
              letter-spacing: 0.5px;
            }
            .content {
              padding: 30px 25px;
            }
            .field-row {
              margin-bottom: 20px;
              border-bottom: 1px solid #f0f4eb;
              padding-bottom: 15px;
            }
            .field-row:last-child {
              border-bottom: none;
              padding-bottom: 0;
            }
            .field-label {
              font-size: 11px;
              font-weight: 700;
              text-transform: uppercase;
              color: #15803d;
              letter-spacing: 1px;
              margin-bottom: 5px;
            }
            .field-value {
              font-size: 15px;
              color: #1f2937;
              line-height: 1.5;
            }
            .message-box {
              background-color: #f9fbf7;
              border-left: 4px solid #16a34a;
              padding: 15px;
              border-radius: 4px;
              font-style: italic;
              white-space: pre-wrap;
              color: #374151;
            }
            .footer {
              background-color: #f3f7f0;
              color: #6b7280;
              padding: 15px 25px;
              text-align: center;
              font-size: 12px;
              border-top: 1px solid #e2ebd5;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Auravive Contact Inquiry</h1>
            </div>
            <div class="content">
              <div class="field-row">
                <div class="field-label">Sender Name</div>
                <div class="field-value"><strong>${name}</strong></div>
              </div>
              <div class="field-row">
                <div class="field-label">Email Address</div>
                <div class="field-value"><a href="mailto:${email}" style="color: #15803d; text-decoration: none;">${email}</a></div>
              </div>
              <div class="field-row">
                <div class="field-label">Subject</div>
                <div class="field-value">${subject || "<em>No Subject Provided</em>"}</div>
              </div>
              <div class="field-row">
                <div class="field-label">Message</div>
                <div class="field-value message-box">${message}</div>
              </div>
            </div>
            <div class="footer">
              This email was sent dynamically from the Auravive Landing Page Contact Form.
            </div>
          </div>
        </body>
        </html>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return Response.json({ success: true, message: "Email sent successfully!" });
  } catch (error: any) {
    console.error("Error sending contact email:", error);
    return Response.json(
      {
        success: false,
        error: "An error occurred while processing your message. Please try again later.",
        details: error?.message || "",
      },
      { status: 500 }
    );
  }
}
