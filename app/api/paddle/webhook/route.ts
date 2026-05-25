import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";
import {
  PADDLE_CONFIG,
  PADDLE_WEBHOOK_EVENTS,
  getCreditsForPlan,
} from "@/lib/config/paddle";
import crypto from "crypto";

/**
 * Paddle Webhook Handler
 * 
 * This endpoint receives webhook notifications from Paddle when subscription
 * events occur (creation, update, cancellation, payments, etc.)
 * 
 * SETUP INSTRUCTIONS:
 * 1. Go to Paddle Dashboard → Developer Tools → Notifications
 * 2. Add webhook endpoint: https://yourdomain.com/api/paddle/webhook
 * 3. Select events to receive (subscription.*, transaction.completed)
 * 4. Copy the webhook secret and add to PADDLE_WEBHOOK_SECRET in .env.local
 * 
 * SECURITY:
 * - Verifies Paddle signature to ensure authenticity
 * - Only processes events from Paddle
 * - Uses Firebase Admin SDK for secure database updates
 */

interface PaddleWebhookPayload {
  event_id: string;
  event_type: string;
  occurred_at: string;
  data: {
    id: string;
    status?: string;
    customer_id?: string;
    custom_data?: {
      userId?: string;
    };
    items?: Array<{
      price_id: string;
      quantity: number;
    }>;
    billing_period?: {
      ends_at: string;
    };
    scheduled_change?: {
      action: string;
      effective_at: string;
    };
  };
}

/**
 * Verify Paddle webhook signature
 * 
 * Paddle signs all webhook requests with a signature in the header.
 * We verify this to ensure the request is legitimate.
 */
function verifyPaddleSignature(
  body: string,
  signature: string | null,
  secret: string
): boolean {
  if (!signature) {
    return false;
  }

  try {
    // Paddle signature format: "ts=timestamp;h1=signature"
    const parts = signature.split(";");
    const timestamp = parts[0]?.split("=")[1];
    const sig = parts[1]?.split("=")[1];

    if (!timestamp || !sig) {
      return false;
    }

    // Verify timestamp is recent (within 5 minutes)
    const currentTime = Math.floor(Date.now() / 1000);
    const signatureTime = parseInt(timestamp);
    
    if (Math.abs(currentTime - signatureTime) > 300) {
      console.error("Webhook signature timestamp too old");
      return false;
    }

    // Compute expected signature
    const payload = `${timestamp}:${body}`;
    const expectedSig = crypto
      .createHmac("sha256", secret)
      .update(payload)
      .digest("hex");

    // Compare signatures (constant-time comparison)
    return crypto.timingSafeEqual(
      Buffer.from(sig),
      Buffer.from(expectedSig)
    );
  } catch (error) {
    console.error("Signature verification error:", error);
    return false;
  }
}

/**
 * Get plan ID from Paddle price ID
 */
function getPlanFromPriceId(priceId: string): "starter" | "pro" | "agency" {
  const starterPriceId = process.env.NEXT_PUBLIC_PADDLE_STARTER_PRICE_ID;
  const proPriceId = process.env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID;
  const agencyPriceId = process.env.NEXT_PUBLIC_PADDLE_AGENCY_PRICE_ID;

  if (priceId === starterPriceId) return "starter";
  if (priceId === proPriceId) return "pro";
  if (priceId === agencyPriceId) return "agency";

  // Default to starter if unknown
  return "starter";
}

/**
 * Handle subscription.created event
 * Called when a user successfully subscribes
 */
async function handleSubscriptionCreated(data: PaddleWebhookPayload["data"]) {
  const userId = data.custom_data?.userId;
  
  if (!userId) {
    console.error("No userId in webhook data");
    return;
  }

  const priceId = data.items?.[0]?.price_id;
  if (!priceId) {
    console.error("No price ID in subscription data");
    return;
  }

  const plan = getPlanFromPriceId(priceId);
  const credits = getCreditsForPlan(plan);

  const subscriptionRef = adminDb.collection("subscriptions").doc(userId);

  await subscriptionRef.set(
    {
      userId,
      plan,
      credits,
      maxCredits: credits,
      paddleSubscriptionId: data.id,
      paddleCustomerId: data.customer_id,
      subscriptionStatus: data.status || "active",
      renewalDate: data.billing_period?.ends_at
        ? new Date(data.billing_period.ends_at)
        : null,
      currentPeriodEnd: data.billing_period?.ends_at
        ? new Date(data.billing_period.ends_at)
        : null,
      updatedAt: new Date(),
    },
    { merge: true }
  );

  console.log(`✅ Subscription created for user ${userId}, plan: ${plan}`);
}

/**
 * Handle subscription.updated event
 * Called when subscription details change (upgrade/downgrade, renewal, etc.)
 */
async function handleSubscriptionUpdated(data: PaddleWebhookPayload["data"]) {
  const userId = data.custom_data?.userId;
  
  if (!userId) {
    console.error("No userId in webhook data");
    return;
  }

  const subscriptionRef = adminDb.collection("subscriptions").doc(userId);
  const doc = await subscriptionRef.get();

  if (!doc.exists) {
    console.error(`Subscription not found for user ${userId}`);
    return;
  }

  const priceId = data.items?.[0]?.price_id;
  if (priceId) {
    const plan = getPlanFromPriceId(priceId);
    const credits = getCreditsForPlan(plan);

    await subscriptionRef.update({
      plan,
      maxCredits: credits,
      subscriptionStatus: data.status || "active",
      renewalDate: data.billing_period?.ends_at
        ? new Date(data.billing_period.ends_at)
        : null,
      currentPeriodEnd: data.billing_period?.ends_at
        ? new Date(data.billing_period.ends_at)
        : null,
      updatedAt: new Date(),
    });

    console.log(`✅ Subscription updated for user ${userId}, plan: ${plan}`);
  }
}

/**
 * Handle subscription.canceled event
 * Called when a subscription is canceled
 */
async function handleSubscriptionCanceled(data: PaddleWebhookPayload["data"]) {
  const userId = data.custom_data?.userId;
  
  if (!userId) {
    console.error("No userId in webhook data");
    return;
  }

  const subscriptionRef = adminDb.collection("subscriptions").doc(userId);

  await subscriptionRef.update({
    subscriptionStatus: "canceled",
    updatedAt: new Date(),
  });

  console.log(`✅ Subscription canceled for user ${userId}`);
}

/**
 * Handle transaction.completed event
 * Called when a payment is successfully processed
 */
async function handleTransactionCompleted(data: PaddleWebhookPayload["data"]) {
  const userId = data.custom_data?.userId;
  
  if (!userId) {
    console.error("No userId in webhook data");
    return;
  }

  const priceId = data.items?.[0]?.price_id;
  if (!priceId) {
    console.error("No price ID in transaction data");
    return;
  }

  const plan = getPlanFromPriceId(priceId);
  const credits = getCreditsForPlan(plan);

  const subscriptionRef = adminDb.collection("subscriptions").doc(userId);

  // Reset credits to maximum on successful payment (monthly renewal)
  await subscriptionRef.update({
    credits,
    maxCredits: credits,
    subscriptionStatus: "active",
    updatedAt: new Date(),
  });

  console.log(`✅ Transaction completed for user ${userId}, credits reset to ${credits}`);
}

/**
 * POST /api/paddle/webhook
 * 
 * Main webhook endpoint that Paddle calls
 */
export async function POST(request: NextRequest) {
  try {
    // Get raw body for signature verification
    const body = await request.text();
    const signature = request.headers.get("paddle-signature");

    // Verify webhook signature
    if (!verifyPaddleSignature(body, signature, PADDLE_CONFIG.webhookSecret)) {
      console.error("❌ Invalid webhook signature");
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 401 }
      );
    }

    // Parse webhook payload
    const payload: PaddleWebhookPayload = JSON.parse(body);
    
    console.log(`📥 Paddle webhook received: ${payload.event_type}`);

    // Route to appropriate handler based on event type
    switch (payload.event_type) {
      case PADDLE_WEBHOOK_EVENTS.SUBSCRIPTION_CREATED:
        await handleSubscriptionCreated(payload.data);
        break;

      case PADDLE_WEBHOOK_EVENTS.SUBSCRIPTION_UPDATED:
        await handleSubscriptionUpdated(payload.data);
        break;

      case PADDLE_WEBHOOK_EVENTS.SUBSCRIPTION_CANCELED:
        await handleSubscriptionCanceled(payload.data);
        break;

      case PADDLE_WEBHOOK_EVENTS.TRANSACTION_COMPLETED:
        await handleTransactionCompleted(payload.data);
        break;

      case PADDLE_WEBHOOK_EVENTS.SUBSCRIPTION_PAUSED:
      case PADDLE_WEBHOOK_EVENTS.SUBSCRIPTION_RESUMED:
        // Handle pause/resume by updating status
        await adminDb.collection("subscriptions")
          .doc(payload.data.custom_data?.userId || "")
          .update({
            subscriptionStatus: payload.data.status || "active",
            updatedAt: new Date(),
          });
        break;

      default:
        console.log(`ℹ️ Unhandled event type: ${payload.event_type}`);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error: any) {
    console.error("❌ Webhook processing error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed", details: error.message },
      { status: 500 }
    );
  }
}

/**
 * GET /api/paddle/webhook
 * 
 * Health check endpoint
 */
export async function GET() {
  return NextResponse.json({
    status: "ok",
    message: "Paddle webhook endpoint is active",
    environment: PADDLE_CONFIG.environment,
  });
}
