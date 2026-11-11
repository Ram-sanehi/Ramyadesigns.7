import { NextRequest, NextResponse } from "next/server";
import { ALL_PRODUCTS } from "@/lib/data";
import { createRazorpayOrder, RAZORPAY_KEY_ID } from "@/lib/razorpay";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { items, couponCode } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty" },
        { status: 400 }
      );
    }

    // SERVER-SIDE CALCULATION: Never trust client prices!
    let subtotalInr = 0;
    for (const item of items) {
      const dbProduct = ALL_PRODUCTS.find((p) => p.id === item.productId);
      if (!dbProduct) {
        return NextResponse.json(
          { error: `Product not found: ${item.productId}` },
          { status: 404 }
        );
      }
      const price = dbProduct.discountedPriceInr || dbProduct.basePriceInr;
      subtotalInr += price * (item.quantity || 1);
    }

    // Validate coupon securely on the server
    let discountInr = 0;
    if (couponCode) {
      const code = couponCode.trim().toUpperCase();
      if (code === "ATELIER10" || code === "RAMYA10") {
        discountInr = Math.round((subtotalInr * 10) / 100);
      } else if (code === "RAMYAVIP" && subtotalInr >= 30000) {
        discountInr = 5000;
      } else if (code === "FIRSTLOOK") {
        discountInr = Math.round((subtotalInr * 15) / 100);
      }
    }

    // Complimentary delivery above ₹15,000, else ₹1,200
    const shippingFeeInr = subtotalInr >= 15000 ? 0 : 1200;
    const finalTotalInr = Math.max(0, subtotalInr - discountInr + shippingFeeInr);

    // Convert to Paisa (1 INR = 100 Paisa)
    const amountInPaisa = Math.round(finalTotalInr * 100);
    const receipt = `rcpt_${Date.now()}`;

    // Create Razorpay Order securely
    const razorpayOrder = await createRazorpayOrder({
      amountInPaisa,
      receipt,
      notes: {
        itemCount: String(items.length),
        coupon: couponCode || "none",
      },
    });

    return NextResponse.json({
      success: true,
      razorpayOrderId: razorpayOrder.id,
      amountInPaisa,
      currency: "INR",
      keyId: RAZORPAY_KEY_ID,
      summary: {
        subtotalInr,
        discountInr,
        shippingFeeInr,
        finalTotalInr,
      },
    });
  } catch (error: any) {
    console.error("Razorpay order creation error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
