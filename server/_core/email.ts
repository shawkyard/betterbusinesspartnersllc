/**
 * Email helper using Brevo (formerly Sendinblue) API
 * Used for customer confirmation and delivery emails for the Revenue Pages Hub
 */
import { ENV } from "./env";

interface EmailOptions {
  to: { email: string; name?: string };
  subject: string;
  htmlContent: string;
  textContent?: string;
}

export async function sendEmail(opts: EmailOptions): Promise<boolean> {
  if (!ENV.brevoApiKey) {
    console.warn("[Email] BREVO_API_KEY not configured — skipping email send");
    return false;
  }
  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": ENV.brevoApiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: { name: "Better Business Partners", email: "sales@wastachgroiai.com" },
        to: [{ email: opts.to.email, name: opts.to.name || opts.to.email }],
        subject: opts.subject,
        htmlContent: opts.htmlContent,
        textContent: opts.textContent,
      }),
    });
    if (!res.ok) {
      const err = await res.text();
      console.error("[Email] Brevo send failed:", err);
      return false;
    }
    console.log(`[Email] Sent to ${opts.to.email}: ${opts.subject}`);
    return true;
  } catch (err) {
    console.error("[Email] Send error:", err);
    return false;
  }
}

/** Send confirmation email after payment */
export async function sendHubConfirmationEmail(opts: {
  customerName: string;
  email: string;
  businessName: string;
  businessUrl: string;
  orderId: number;
}): Promise<boolean> {
  return sendEmail({
    to: { email: opts.email, name: opts.customerName },
    subject: "✅ Your AI Revenue Page Hub is Being Built",
    htmlContent: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:'Helvetica Neue',Arial,sans-serif;">
  <div style="max-width:600px;margin:40px auto;background:white;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
    <div style="background:linear-gradient(135deg,#0d0d1a,#1a1a2e);padding:40px 32px;text-align:center;">
      <div style="width:48px;height:48px;background:linear-gradient(135deg,#F97316,#ea580c);border-radius:12px;margin:0 auto 16px;display:flex;align-items:center;justify-content:center;">
        <span style="color:white;font-size:24px;">⚡</span>
      </div>
      <h1 style="color:white;margin:0;font-size:24px;font-weight:800;">Your Hub is Being Built</h1>
      <p style="color:rgba(255,255,255,0.6);margin:8px 0 0;font-size:15px;">Better Business Partners LLC</p>
    </div>
    <div style="padding:40px 32px;">
      <p style="color:#111;font-size:16px;margin:0 0 16px;">Hi ${opts.customerName},</p>
      <p style="color:#444;font-size:15px;line-height:1.6;margin:0 0 24px;">
        Thank you for your order! Our AI is now scanning <strong>${opts.businessName}</strong> and building your customized Revenue Page Hub.
      </p>
      <div style="background:#f8f9fa;border-radius:10px;padding:20px 24px;margin:0 0 24px;">
        <p style="color:#111;font-weight:700;font-size:14px;margin:0 0 12px;">What's happening now:</p>
        <div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:10px;">
          <span style="color:#F97316;font-size:16px;margin-top:2px;">🔍</span>
          <div><strong style="color:#111;font-size:14px;">Scanning your website</strong><br><span style="color:#666;font-size:13px;">Extracting your brand, colors, fonts, and messaging</span></div>
        </div>
        <div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:10px;">
          <span style="color:#F97316;font-size:16px;margin-top:2px;">🎯</span>
          <div><strong style="color:#111;font-size:14px;">Identifying your top audiences</strong><br><span style="color:#666;font-size:13px;">Finding the 18 customer types most likely to buy from you</span></div>
        </div>
        <div style="display:flex;align-items:flex-start;gap:12px;">
          <span style="color:#F97316;font-size:16px;margin-top:2px;">⚡</span>
          <div><strong style="color:#111;font-size:14px;">Building 18 landing pages</strong><br><span style="color:#666;font-size:13px;">Each page tailored to a specific audience with real copy and CTAs</span></div>
        </div>
      </div>
      <div style="background:#fff8f3;border:1px solid #fed7aa;border-radius:10px;padding:16px 20px;margin:0 0 24px;">
        <p style="color:#9a3412;font-size:14px;margin:0;"><strong>⏱ Timeline:</strong> Your hub will be ready for review within 24–48 hours. We'll email you the moment it's live.</p>
      </div>
      <p style="color:#444;font-size:15px;line-height:1.6;margin:0 0 8px;">
        If you have any questions in the meantime, just reply to this email.
      </p>
      <p style="color:#444;font-size:15px;margin:0;">— The Better Business Partners Team</p>
    </div>
    <div style="background:#f8f9fa;padding:20px 32px;text-align:center;border-top:1px solid #eee;">
      <p style="color:#999;font-size:12px;margin:0;">Better Business Partners LLC · betterbusinesspartnersllc.com</p>
    </div>
  </div>
</body>
</html>`,
    textContent: `Hi ${opts.customerName},\n\nThank you for your order! Our AI is now scanning ${opts.businessName} and building your customized Revenue Page Hub.\n\nWe'll email you within 24-48 hours when your hub is ready.\n\n— The Better Business Partners Team`,
  });
}

/** Send delivery email when hub is approved and live */
export async function sendHubDeliveryEmail(opts: {
  customerName: string;
  email: string;
  businessName: string;
  hubUrl: string;
  pageCount: number;
}): Promise<boolean> {
  return sendEmail({
    to: { email: opts.email, name: opts.customerName },
    subject: "🚀 Your Revenue Page Hub is Live!",
    htmlContent: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:'Helvetica Neue',Arial,sans-serif;">
  <div style="max-width:600px;margin:40px auto;background:white;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
    <div style="background:linear-gradient(135deg,#0d0d1a,#1a1a2e);padding:40px 32px;text-align:center;">
      <div style="font-size:48px;margin-bottom:16px;">🚀</div>
      <h1 style="color:white;margin:0;font-size:24px;font-weight:800;">Your Hub is Live!</h1>
      <p style="color:rgba(255,255,255,0.6);margin:8px 0 0;font-size:15px;">${opts.pageCount} audience-specific landing pages, ready to convert</p>
    </div>
    <div style="padding:40px 32px;">
      <p style="color:#111;font-size:16px;margin:0 0 16px;">Hi ${opts.customerName},</p>
      <p style="color:#444;font-size:15px;line-height:1.6;margin:0 0 24px;">
        Your <strong>${opts.businessName}</strong> Revenue Page Hub is now live and ready to use. You have <strong>${opts.pageCount} custom landing pages</strong>, each targeting a different audience segment.
      </p>
      <div style="text-align:center;margin:0 0 32px;">
        <a href="${opts.hubUrl}" style="display:inline-block;background:linear-gradient(135deg,#F97316,#ea580c);color:white;font-weight:700;font-size:16px;padding:16px 32px;border-radius:10px;text-decoration:none;box-shadow:0 4px 16px rgba(249,115,22,0.4);">
          View My Revenue Hub →
        </a>
      </div>
      <p style="color:#444;font-size:15px;line-height:1.6;margin:0 0 8px;">
        Share individual page links with specific prospects, run targeted ads to each audience, or embed them in your email campaigns.
      </p>
      <p style="color:#444;font-size:15px;margin:0;">— The Better Business Partners Team</p>
    </div>
    <div style="background:#f8f9fa;padding:20px 32px;text-align:center;border-top:1px solid #eee;">
      <p style="color:#999;font-size:12px;margin:0;">Better Business Partners LLC · betterbusinesspartnersllc.com</p>
    </div>
  </div>
</body>
</html>`,
    textContent: `Hi ${opts.customerName},\n\nYour ${opts.businessName} Revenue Page Hub is now live!\n\nView your hub: ${opts.hubUrl}\n\nYou have ${opts.pageCount} custom landing pages ready to use.\n\n— The Better Business Partners Team`,
  });
}
