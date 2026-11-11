import { Order, OrderStatus } from "@/types";
import { formatINR } from "@/lib/utils";

export interface StatusNotificationPayload {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  newStatus: OrderStatus;
  courierName?: string;
  trackingId?: string;
  trackingUrl?: string;
  totalInr: number;
}

export interface NotificationResult {
  email: {
    subject: string;
    html: string;
  };
  whatsApp: {
    messageText: string;
    waLink: string;
  };
}

export function generateStatusNotification(payload: StatusNotificationPayload): NotificationResult {
  const {
    orderNumber,
    customerName,
    customerPhone,
    newStatus,
    courierName,
    trackingId,
    trackingUrl,
    totalInr,
  } = payload;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ramyadesigns.com";
  const trackingLink = `${siteUrl}/account/orders/${orderNumber}`;

  let subject = `Ramya Designs - Update on Order #${orderNumber}`;
  let headline = "Order Update";
  let messageBody = "Your order status has been updated by our studio team.";
  let highlightBadge = "In Production";

  switch (newStatus) {
    case "placed":
      subject = `Order Confirmed #${orderNumber} | Ramya Designs`;
      headline = "Your Dress Order is Placed";
      highlightBadge = "Order Placed";
      messageBody =
        "Thank you for choosing Ramya Designs. Your order has been registered and our studio team has been assigned your dress specifications.";
      break;

    case "confirmed":
      subject = `Order Confirmed #${orderNumber} | Pattern Drafting Assigned`;
      headline = "Pattern Drafting & Fabric Allocation";
      highlightBadge = "Confirmed";
      messageBody =
        "Your silk yardage has undergone thread-density inspection. Patterns are currently being verified against your selected measurements.";
      break;

    case "in_stitching_preparing":
    case "tailoring_in_progress":
      subject = `In Stitching #${orderNumber} | Master Tailoring in Progress`;
      headline = "Master Tailoring in Progress";
      highlightBadge = "In Stitching";
      messageBody =
        "Our master artisans in Mumbai are hand-pleating, installing the flexible interior corsetry, and hand-embroidering the artisanal motifs on your gown.";
      break;

    case "quality_check":
      subject = `Quality Check #${orderNumber} | Drape Inspection`;
      headline = "Quality & Drape Inspection";
      highlightBadge = "Quality Check";
      messageBody =
        "Your dress has completed tailoring and is now undergoing our rigorous seam, lining, and drape inspection under daylight spectrum lamps.";
      break;

    case "shipped":
      subject = `Your Order Has Shipped #${orderNumber} | ${courierName || "Express Courier"}`;
      headline = "Packed in Keepsake Box & Dispatched";
      highlightBadge = "Shipped";
      messageBody = `Your garment has been enveloped in breathable muslin, sealed in our signature keepsake box, and handed over to ${
        courierName || "our dedicated luxury courier partner"
      }. Airway Bill (AWB): ${trackingId || "Assigned"}.`;
      break;

    case "out_for_delivery":
      subject = `Out for Delivery Today #${orderNumber} | Ramya Designs`;
      headline = "Your Package is Out for Delivery";
      highlightBadge = "Out for Delivery";
      messageBody =
        "Your package is in the courier vehicle and will be presented at your doorstep today. Please ensure an authorized recipient is present to receive the parcel.";
      break;

    case "delivered":
      subject = `Delivered #${orderNumber} | Worn with Grace`;
      headline = "Delivered to Your Doorstep";
      highlightBadge = "Delivered";
      messageBody =
        "We hope your new creation brings you joy and confidence. Remember that Ramya Designs offers complimentary fit adjustments within 7 days of delivery.";
      break;

    case "cancelled":
      subject = `Order Cancelled #${orderNumber} | Ramya Designs`;
      headline = "Order Cancellation Confirmed";
      highlightBadge = "Cancelled";
      messageBody =
        "Your order cancellation has been processed. If any advance payment was captured, the full refund has been initiated to your original payment method.";
      break;

    case "return_requested":
      subject = `Return / Alteration Requested #${orderNumber}`;
      headline = "Alteration Request Received";
      highlightBadge = "Return Requested";
      messageBody =
        "Our studio team has logged your alteration request. We will reach out within 24 hours to schedule complimentary doorstep pickup.";
      break;

    case "returned":
      subject = `Dress Received at Studio #${orderNumber}`;
      headline = "Dress Received at Mumbai Studio";
      highlightBadge = "Returned";
      messageBody =
        "Your dress has arrived safely back at our Mumbai studio for fit alterations or quality verification.";
      break;

    case "refunded":
      subject = `Refund Completed #${orderNumber} | Ramya Designs`;
      headline = "Refund Successfully Processed";
      highlightBadge = "Refunded";
      messageBody = `A full refund of ${formatINR(
        totalInr
      )} has been credited via Razorpay. It will reflect in your account within 3-5 business days.`;
      break;
  }

  // Luxury HTML Email Template
  const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #FFF7F8; margin: 0; padding: 24px; color: #2B2024; }
    .card { max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #F4C2D0; border-radius: 24px; padding: 40px; box-shadow: 0 4px 20px rgba(194, 85, 111, 0.08); }
    .header { text-align: center; border-bottom: 1px solid #FCE8EF; padding-bottom: 24px; margin-bottom: 28px; }
    .brand { font-family: 'Georgia', serif; font-size: 28px; letter-spacing: 2px; color: #2B2024; text-transform: uppercase; margin: 0; }
    .tagline { font-size: 10px; letter-spacing: 3px; color: #C2556F; text-transform: uppercase; margin-top: 4px; font-weight: 600; }
    .badge { display: inline-block; padding: 6px 16px; border-radius: 999px; background: #FCE8EF; color: #8E2F4A; font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 600; margin-bottom: 16px; }
    .title { font-family: 'Georgia', serif; font-size: 24px; font-weight: normal; margin: 0 0 12px 0; color: #2B2024; }
    .body-text { font-size: 14px; line-height: 1.7; color: #5C4A50; margin-bottom: 24px; }
    .details-box { background: #FFF7F8; border-radius: 16px; padding: 20px; margin-bottom: 28px; border: 1px solid #F4C2D0; font-size: 13px; }
    .btn { display: inline-block; padding: 14px 32px; background: #C2556F; color: #ffffff !important; text-decoration: none; border-radius: 999px; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; font-weight: 600; text-align: center; }
    .footer { text-align: center; margin-top: 32px; font-size: 11px; color: #8E7A81; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h1 class="brand">Ramya Designs</h1>
      <div class="tagline">Designer Dress Boutique • Mumbai</div>
    </div>
    <div style="text-align: center;">
      <span class="badge">${highlightBadge}</span>
      <h2 class="title">${headline}</h2>
      <p class="body-text">Dear ${customerName || "Customer"},<br><br>${messageBody}</p>
    </div>
    <div class="details-box">
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="color: #8E7A81; padding: 6px 0;">Order Reference:</td>
          <td style="text-align: right; font-weight: 600; color: #2B2024;">#${orderNumber}</td>
        </tr>
        <tr>
          <td style="color: #8E7A81; padding: 6px 0;">Total Amount:</td>
          <td style="text-align: right; font-weight: 600; color: #C2556F;">${formatINR(totalInr)}</td>
        </tr>
        ${
          courierName
            ? `<tr>
                <td style="color: #8E7A81; padding: 6px 0;">Courier Partner:</td>
                <td style="text-align: right; font-weight: 600;">${courierName}</td>
              </tr>`
            : ""
        }
        ${
          trackingId
            ? `<tr>
                <td style="color: #8E7A81; padding: 6px 0;">Airway Bill (AWB):</td>
                <td style="text-align: right; font-family: monospace; font-weight: 600;">${trackingId}</td>
              </tr>`
            : ""
        }
      </table>
    </div>
    <div style="text-align: center;">
      <a href="${trackingLink}" class="btn">View Live Vertical Timeline</a>
    </div>
    <div class="footer">
      <p style="font-style: italic;">"Designed with love. Worn with grace."</p>
      <p>Studio 4, Kala Ghoda, Mumbai 400001 • concierge@ramyadesigns.com</p>
    </div>
  </div>
</body>
</html>
  `.trim();

  // Clean WhatsApp notification string
  const cleanPhone = (customerPhone || "919214517402").replace(/\D/g, "");
  const waText = `*Ramya Designs - Order Update* 🌸\n\nDear ${
    customerName || "Customer"
  },\n\nYour Order *#${orderNumber}* is now *${highlightBadge}*.\n${messageBody}\n\n*Total:* ${formatINR(
    totalInr
  )}${courierName ? `\n*Courier:* ${courierName}` : ""}${
    trackingId ? `\n*AWB:* ${trackingId}` : ""
  }\n\n👉 *Track Live Timeline:* ${trackingLink}\n\nStudio Support: +91 92145 17402`;

  const waLink = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(waText)}`;

  return {
    email: {
      subject,
      html: emailHtml,
    },
    whatsApp: {
      messageText: waText,
      waLink,
    },
  };
}
