/**
 * Email helper — Titan Mail SMTP
 * Sends form submissions to all 3 recipients:
 *   sales@wastachgroiai.com
 *   aldubon02@gmail.com
 *   shawkyard@gmail.com
 */
import nodemailer from "nodemailer";

const RECIPIENTS = [
  "sales@wastachgroiai.com",
  "aldubon02@gmail.com",
  "shawkyard@gmail.com",
];

function createTransport() {
  return nodemailer.createTransport({
    host: process.env.TITAN_SMTP_HOST || "smtp.titan.email",
    port: parseInt(process.env.TITAN_SMTP_PORT || "465"),
    secure: true, // SSL
    auth: {
      user: process.env.TITAN_SMTP_USER || "sales@wastachgroiai.com",
      pass: process.env.TITAN_SMTP_PASS || "",
    },
  });
}

export interface LeadEmailData {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
  systemType?: string;
  timeline?: string;
  summary?: string;
  source?: string; // which page/form the lead came from
}

export async function sendLeadEmail(data: LeadEmailData): Promise<boolean> {
  const smtpPass = process.env.TITAN_SMTP_PASS;
  if (!smtpPass) {
    console.warn("[Email] TITAN_SMTP_PASS not set — skipping email send");
    return false;
  }

  const subject = `New Lead from Better Business Partners${data.source ? ` — ${data.source}` : ""}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 20px; border-radius: 8px;">
      <div style="background: linear-gradient(135deg, #F97316, #ea580c); padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 22px;">🔔 New Lead — Better Business Partners</h1>
        ${data.source ? `<p style="color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 14px;">Source: ${data.source}</p>` : ""}
      </div>
      <div style="background: white; padding: 24px; border-radius: 0 0 8px 8px; border: 1px solid #e5e7eb;">
        <table style="width: 100%; border-collapse: collapse;">
          ${data.name ? `<tr><td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #374151; width: 140px;">Name</td><td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #111827;">${data.name}</td></tr>` : ""}
          ${data.email ? `<tr><td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #374151;">Email</td><td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;"><a href="mailto:${data.email}" style="color: #F97316;">${data.email}</a></td></tr>` : ""}
          ${data.phone ? `<tr><td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #374151;">Phone</td><td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6;"><a href="tel:${data.phone}" style="color: #F97316;">${data.phone}</a></td></tr>` : ""}
          ${data.company ? `<tr><td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #374151;">Company</td><td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #111827;">${data.company}</td></tr>` : ""}
          ${data.systemType ? `<tr><td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #374151;">System Type</td><td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #111827;">${data.systemType}</td></tr>` : ""}
          ${data.timeline ? `<tr><td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #374151;">Timeline</td><td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #111827;">${data.timeline}</td></tr>` : ""}
          ${data.summary ? `<tr><td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #374151;">Project Summary</td><td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #111827;">${data.summary}</td></tr>` : ""}
          ${data.message ? `<tr><td style="padding: 10px 0; font-weight: bold; color: #374151; vertical-align: top;">Message</td><td style="padding: 10px 0; color: #111827; white-space: pre-wrap;">${data.message}</td></tr>` : ""}
        </table>
        <div style="margin-top: 20px; padding: 12px; background: #fff7ed; border-radius: 6px; border-left: 4px solid #F97316;">
          <p style="margin: 0; font-size: 13px; color: #92400e;">⚡ Respond within 1 hour to maximize conversion. Reply directly to this email to reach the lead.</p>
        </div>
      </div>
      <p style="text-align: center; color: #9ca3af; font-size: 12px; margin-top: 16px;">Better Business Partners LLC · betterbusinesspartnersllc.com</p>
    </div>
  `;

  const text = [
    `NEW LEAD — Better Business Partners`,
    data.source ? `Source: ${data.source}` : "",
    ``,
    data.name ? `Name: ${data.name}` : "",
    data.email ? `Email: ${data.email}` : "",
    data.phone ? `Phone: ${data.phone}` : "",
    data.company ? `Company: ${data.company}` : "",
    data.systemType ? `System Type: ${data.systemType}` : "",
    data.timeline ? `Timeline: ${data.timeline}` : "",
    data.summary ? `Project Summary: ${data.summary}` : "",
    data.message ? `Message: ${data.message}` : "",
  ].filter(Boolean).join("\n");

  try {
    const transport = createTransport();
    await transport.sendMail({
      from: `"Better Business Partners" <sales@wastachgroiai.com>`,
      to: RECIPIENTS.join(", "),
      replyTo: data.email || "sales@wastachgroiai.com",
      subject,
      text,
      html,
    });
    console.log(`[Email] Lead email sent to ${RECIPIENTS.length} recipients`);
    return true;
  } catch (err) {
    console.error("[Email] Failed to send lead email:", err);
    return false;
  }
}
