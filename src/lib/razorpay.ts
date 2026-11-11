import crypto from "crypto";

export const RAZORPAY_KEY_ID =
  process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_RamyaAtelierKey";
export const RAZORPAY_KEY_SECRET =
  process.env.RAZORPAY_KEY_SECRET || "rzp_test_secret_ramya_designs";
export const RAZORPAY_WEBHOOK_SECRET =
  process.env.RAZORPAY_WEBHOOK_SECRET || "whsec_ramya_test_secret";

export const isLiveRazorpayConfigured = () => {
  return Boolean(
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID &&
    process.env.RAZORPAY_KEY_SECRET &&
    !process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID.includes("RamyaAtelierKey")
  );
};

export interface CreateOrderParams {
  amountInPaisa: number;
  receipt: string;
  notes?: Record<string, string>;
}

export interface RazorpayOrderResponse {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
  status: string;
}

/**
 * Creates an order on Razorpay servers securely.
 */
export async function createRazorpayOrder({
  amountInPaisa,
  receipt,
  notes = {},
}: CreateOrderParams): Promise<RazorpayOrderResponse> {
  if (isLiveRazorpayConfigured()) {
    const authHeader = Buffer.from(
      `${process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`
    ).toString("base64");

    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${authHeader}`,
      },
      body: JSON.stringify({
        amount: amountInPaisa,
        currency: "INR",
        receipt,
        notes,
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error?.description || "Failed to create Razorpay Order");
    }

    return await response.json();
  }

  // Test mode fallback
  return {
    id: `order_test_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    amount: amountInPaisa,
    currency: "INR",
    receipt,
    status: "created",
  };
}

/**
 * Verifies Razorpay HMAC SHA256 payment signature.
 */
export function verifyRazorpaySignature({
  orderId,
  paymentId,
  signature,
}: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  if (isLiveRazorpayConfigured()) {
    const body = `${orderId}|${paymentId}`;
    const expected = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(body)
      .digest("hex");

    return expected === signature;
  }

  // Test mode: if signature exists or starts with test_
  return Boolean(signature && signature.length > 5);
}

/**
 * Verifies Razorpay Webhook HMAC SHA256 signature.
 */
export function verifyWebhookSignature({
  rawBody,
  signature,
}: {
  rawBody: string;
  signature: string;
}): boolean {
  if (isLiveRazorpayConfigured()) {
    const expected = crypto
      .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET!)
      .update(rawBody)
      .digest("hex");

    return expected === signature;
  }

  return true;
}
