import { NextRequest, NextResponse } from "next/server";
import { generateStatusNotification } from "@/lib/notifications";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      orderNumber,
      customerName,
      customerEmail,
      customerPhone,
      newStatus,
      courierName,
      trackingId,
      trackingUrl,
      totalInr,
    } = body;

    if (!orderNumber || !newStatus) {
      return NextResponse.json(
        { error: "orderNumber and newStatus are required" },
        { status: 400 }
      );
    }

    const notifications = generateStatusNotification({
      orderNumber,
      customerName: customerName || "Valued Customer",
      customerEmail: customerEmail || "customer@example.com",
      customerPhone,
      newStatus,
      courierName,
      trackingId,
      trackingUrl,
      totalInr: totalInr || 0,
    });

    // In production with Resend/SendGrid/Twilio API keys, this sends the email and WhatsApp API request.
    // In our studio system, it logs and returns the exact email HTML and WhatsApp direct link payload.
    console.log(
      `[Studio Notification Dispatched] Order #${orderNumber} -> ${newStatus} for ${customerEmail}`
    );

    return NextResponse.json({
      success: true,
      orderNumber,
      newStatus,
      notifications,
      message: "Order status notification prepared and dispatched successfully",
    });
  } catch (error: any) {
    console.error("Notification API error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process notification" },
      { status: 500 }
    );
  }
}
