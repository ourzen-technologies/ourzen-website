/**
 * OURZEN Technologies — Enquiry Email Notifier (Google Apps Script)
 *
 * Host this script on: noreply.ourzen@gmail.com
 * Sends (HTML + plain-text fallback):
 *   1. Company alert email  -> ourzentechnologies@gmail.com (Reply-To: customer email)
 *   2. Customer confirmation -> visitor email (Reply-To: ourzentechnologies@gmail.com)
 *
 * Setup:
 * 1. Open https://script.google.com signed in as noreply.ourzen@gmail.com
 * 2. Create a new project and paste this file into Code.gs
 * 3. (Optional) Project Settings -> Script properties -> add ENQUIRY_WEBHOOK_SECRET
 * 4. Deploy -> New deployment -> Web app
 *    - Execute as: Me (noreply.ourzen@gmail.com)
 *    - Who has access: Anyone
 * 5. Copy the Web app URL and set ENQUIRY_WEBHOOK_URL (and ENQUIRY_WEBHOOK_SECRET)
 *    in .env.local and Vercel Environment Variables.
 */

const COMPANY_ALERT_EMAIL = "ourzentechnologies@gmail.com";
const SENDER_NAME = "OURZEN Technologies";
const SITE_URL = "https://www.ourzen.in";
const LOGO_URL = "https://www.ourzen.in/images/ourzen-brand-logo.png";
const TAGLINE = "One Platform. Endless Possibilities.";

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const expectedSecret =
      PropertiesService.getScriptProperties().getProperty("ENQUIRY_WEBHOOK_SECRET") || "";

    if (expectedSecret && data.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "Unauthorized" });
    }

    const name = String(data.name || "").trim();
    const customerEmail = String(data.email || "").trim();
    const company = String(data.company || "").trim() || "N/A";
    const service = String(data.service || "").trim() || "General Enquiry";
    const description = String(data.description || "").trim();
    const refId = data.id ? String(data.id).slice(-8).toUpperCase() : "N/A";

    if (!customerEmail) {
      return jsonResponse({ ok: false, error: "Missing customer email" });
    }

    // 1. Company alert email (noreply.ourzen@gmail.com -> ourzentechnologies@gmail.com)
    MailApp.sendEmail({
      to: COMPANY_ALERT_EMAIL,
      name: SENDER_NAME,
      replyTo: customerEmail,
      subject: `[OURZEN Enquiry #${refId}] ${service} — ${name || "Visitor"}`,
      body: [
        "New enquiry received via ourzen.in",
        "",
        `Reference ID: ${refId}`,
        `Name: ${name || "N/A"}`,
        `Email: ${customerEmail}`,
        `Company: ${company}`,
        `Topic / Service: ${service}`,
        "",
        "Message:",
        description,
      ].join("\n"),
      htmlBody: buildCompanyAlertHtml({
        refId,
        name: name || "N/A",
        customerEmail,
        company,
        service,
        description,
      }),
    });

    // 2. Customer confirmation email (noreply.ourzen@gmail.com -> customer email)
    MailApp.sendEmail({
      to: customerEmail,
      name: SENDER_NAME,
      replyTo: COMPANY_ALERT_EMAIL,
      subject: `We received your enquiry — OURZEN Technologies (#${refId})`,
      body: [
        `Hi ${name || "there"},`,
        "",
        "Thank you for contacting OURZEN Technologies. We have received your enquiry and our team will review it and get back to you soon.",
        "",
        `Reference ID: ${refId}`,
        `Topic / Service: ${service}`,
        `Company: ${company}`,
        "",
        "Your message:",
        description,
        "",
        `If you need to add anything, simply reply to this email or write to ${COMPANY_ALERT_EMAIL}.`,
        "",
        "Best regards,",
        "OURZEN Technologies",
        TAGLINE,
        SITE_URL,
      ].join("\n"),
      htmlBody: buildCustomerConfirmationHtml({
        refId,
        name: name || "there",
        company,
        service,
        description,
      }),
    });

    return jsonResponse({ ok: true, refId: refId });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function buildCompanyAlertHtml(info) {
  const safeName = escapeHtml(info.name);
  const safeEmail = escapeHtml(info.customerEmail);
  const safeCompany = escapeHtml(info.company);
  const safeService = escapeHtml(info.service);
  const safeRef = escapeHtml(info.refId);
  const safeDesc = escapeHtml(info.description).replace(/\n/g, "<br/>");

  const content = `
    <p style="margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#FF6B00;">
      New Website Enquiry
    </p>
    <h1 style="margin:0 0 18px;font-size:22px;line-height:1.3;color:#082653;">
      ${safeService}
    </h1>

    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;background:#F3F6FA;border-radius:10px;margin-bottom:20px;">
      <tr>
        <td style="padding:12px 16px;font-size:13px;color:#64748B;width:140px;border-bottom:1px solid #E2E8F0;">Reference ID</td>
        <td style="padding:12px 16px;font-size:13px;font-weight:700;color:#082653;border-bottom:1px solid #E2E8F0;">#${safeRef}</td>
      </tr>
      <tr>
        <td style="padding:12px 16px;font-size:13px;color:#64748B;border-bottom:1px solid #E2E8F0;">Name</td>
        <td style="padding:12px 16px;font-size:13px;font-weight:600;color:#082653;border-bottom:1px solid #E2E8F0;">${safeName}</td>
      </tr>
      <tr>
        <td style="padding:12px 16px;font-size:13px;color:#64748B;border-bottom:1px solid #E2E8F0;">Email</td>
        <td style="padding:12px 16px;font-size:13px;color:#082653;border-bottom:1px solid #E2E8F0;">
          <a href="mailto:${safeEmail}" style="color:#FF6B00;text-decoration:none;font-weight:600;">${safeEmail}</a>
        </td>
      </tr>
      <tr>
        <td style="padding:12px 16px;font-size:13px;color:#64748B;border-bottom:1px solid #E2E8F0;">Company</td>
        <td style="padding:12px 16px;font-size:13px;color:#082653;border-bottom:1px solid #E2E8F0;">${safeCompany}</td>
      </tr>
      <tr>
        <td style="padding:12px 16px;font-size:13px;color:#64748B;">Topic / Service</td>
        <td style="padding:12px 16px;font-size:13px;font-weight:600;color:#082653;">${safeService}</td>
      </tr>
    </table>

    <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;color:#082653;">
      Message Details
    </p>
    <div style="padding:16px;border:1px solid #E2E8F0;border-radius:10px;background:#FFFFFF;font-size:14px;line-height:1.6;color:#334155;">
      ${safeDesc}
    </div>

    <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:24px;">
      <tr>
        <td style="border-radius:8px;background:#FF6B00;">
          <a href="mailto:${safeEmail}?subject=${encodeURIComponent("Re: OURZEN Enquiry #" + info.refId)}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:700;color:#FFFFFF;text-decoration:none;">
            Reply to ${safeName}
          </a>
        </td>
      </tr>
    </table>
  `;

  return wrapEmailLayout("New Enquiry Alert — OURZEN Technologies", content);
}

function buildCustomerConfirmationHtml(info) {
  const safeName = escapeHtml(info.name);
  const safeCompany = escapeHtml(info.company);
  const safeService = escapeHtml(info.service);
  const safeRef = escapeHtml(info.refId);
  const safeDesc = escapeHtml(info.description).replace(/\n/g, "<br/>");

  const content = `
    <p style="margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#FF6B00;">
      Enquiry Received
    </p>
    <h1 style="margin:0 0 14px;font-size:22px;line-height:1.3;color:#082653;">
      Thank you for reaching out, ${safeName}!
    </h1>
    <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#64748B;">
      We have received your enquiry at <strong style="color:#082653;">OURZEN Technologies</strong>. Our team will review your details and get back to you promptly.
    </p>

    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;background:#F3F6FA;border-radius:10px;margin-bottom:20px;">
      <tr>
        <td style="padding:12px 16px;font-size:13px;color:#64748B;width:140px;border-bottom:1px solid #E2E8F0;">Reference ID</td>
        <td style="padding:12px 16px;font-size:13px;font-weight:700;color:#082653;border-bottom:1px solid #E2E8F0;">#${safeRef}</td>
      </tr>
      <tr>
        <td style="padding:12px 16px;font-size:13px;color:#64748B;border-bottom:1px solid #E2E8F0;">Topic / Service</td>
        <td style="padding:12px 16px;font-size:13px;font-weight:600;color:#082653;border-bottom:1px solid #E2E8F0;">${safeService}</td>
      </tr>
      <tr>
        <td style="padding:12px 16px;font-size:13px;color:#64748B;">Company</td>
        <td style="padding:12px 16px;font-size:13px;color:#082653;">${safeCompany}</td>
      </tr>
    </table>

    <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;color:#082653;">
      Summary of Your Message
    </p>
    <div style="padding:16px;border:1px solid #E2E8F0;border-radius:10px;background:#FFFFFF;font-size:14px;line-height:1.6;color:#334155;">
      ${safeDesc}
    </div>

    <p style="margin:20px 0 0;font-size:13px;line-height:1.6;color:#64748B;">
      Need to share more details? Simply reply to this email or write to
      <a href="mailto:${COMPANY_ALERT_EMAIL}" style="color:#FF6B00;font-weight:600;text-decoration:none;">${COMPANY_ALERT_EMAIL}</a>.
    </p>

    <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:24px;">
      <tr>
        <td style="border-radius:8px;background:#082653;">
          <a href="${SITE_URL}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:700;color:#FFFFFF;text-decoration:none;">
            Visit ourzen.in
          </a>
        </td>
      </tr>
    </table>
  `;

  return wrapEmailLayout("We Received Your Enquiry — OURZEN Technologies", content);
}

function wrapEmailLayout(pageTitle, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>${escapeHtml(pageTitle)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F3F6FA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F3F6FA;padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid #E2E8F0;">
          <!-- Header -->
          <tr>
            <td style="background:#FFFFFF;padding:24px 32px;border-bottom:3px solid #FF6B00;">
              <a href="${SITE_URL}" style="text-decoration:none;">
                <img src="${LOGO_URL}" alt="OURZEN Technologies" height="40" style="display:block;height:40px;width:auto;border:0;" />
              </a>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:32px;">
              ${bodyHtml}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#14243B;padding:22px 32px;text-align:center;">
              <p style="margin:0 0 4px;font-size:13px;font-weight:700;color:#FFFFFF;">OURZEN Technologies</p>
              <p style="margin:0 0 10px;font-size:12px;color:#CBD5E1;">${TAGLINE}</p>
              <p style="margin:0;font-size:11px;color:#94A3B8;">
                <a href="${SITE_URL}" style="color:#FF6B00;text-decoration:none;">ourzen.in</a>
                &nbsp;•&nbsp;
                <a href="mailto:${COMPANY_ALERT_EMAIL}" style="color:#CBD5E1;text-decoration:none;">${COMPANY_ALERT_EMAIL}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
