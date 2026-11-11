import { NextRequest, NextResponse } from "next/server";
import { verifyWebhookSignature } from "@/lib/razorpay";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") || "";

    const isValid = verifyWebhookSignature({ rawBody, signature });
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid webhook signature" },
        { status: 400 }
      );
    }

    const payload = JSON.parse(rawBody);
    const event = payload.event;

    console.log(`[Razorpay Webhook] Received event: ${event}`, {
      orderId: payload.payload?.payment?.entity?.order_id,
      paymentId: payload.payload?.payment?.entity?.id,
      amount: payload.payload?.payment?.entity?.amount,
    });

    switch (event) {
      case "payment.captured":
        // Backup: Update order status to 'confirmed' / payment status 'captured'
        break;
      case "payment.failed":
        // Log payment failure and alert customer care
        break;
      case "order.paid":
        // Confirm inventory decrement and initiate studio tailoring timeline
        break;
      default:
        console.log(`Unhandled webhook event: ${event}`);
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    console.error("Razorpay webhook handler error:", err);
    return NextResponse.json(
      { error: "Webhook processing error" },
      { status: 500 }
    );
  }
}
