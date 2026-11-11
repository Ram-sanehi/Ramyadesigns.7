import { NextRequest, NextResponse } from "next/server";
import { verifyRazorpaySignature } from "@/lib/razorpay";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      payment_method, // 'razorpay' or 'cod'
      customer_email,
      customer_phone,
      shipping_address,
      items,
      subtotal_inr,
      discount_inr,
      shipping_fee_inr,
      total_inr,
    } = body;

    // If payment method is Cash on Delivery (COD)
    if (payment_method === "cod") {
      const orderNumber = `RD-${new Date().getFullYear()}-${Math.floor(
        1000 + Math.random() * 9000
      )}`;

      return NextResponse.json({
        success: true,
        orderNumber,
        paymentStatus: "pending",
        currentStatus: "placed",
        message: "Order placed with Cash on Delivery",
      });
    }

    // Verify Razorpay HMAC signature
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: "Missing Razorpay verification parameters" },
        { status: 400 }
      );
    }

    const isValid = verifyRazorpaySignature({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
    });

    if (!isValid) {
      return NextResponse.json(
        { error: "Payment verification failed: Invalid HMAC SHA256 signature" },
        { status: 400 }
      );
    }

    // Order successfully verified
    const orderNumber = `RD-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    return NextResponse.json({
      success: true,
      orderNumber,
      paymentStatus: "captured",
      currentStatus: "placed",
      razorpay_payment_id,
      razorpay_order_id,
      message: "Payment successfully verified and order reserved",
    });
  } catch (error: any) {
    console.error("Payment verification error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to verify payment" },
      { status: 500 }
    );
  }
}
