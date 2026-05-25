import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";

/**
 * Initialize user subscription
 * Creates a trial subscription with 5 credits for new users
 * GET /api/init-subscription?userId=YOUR_USER_ID
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 }
      );
    }

    const subscriptionRef = adminDb.collection("subscriptions").doc(userId);
    const subscriptionDoc = await subscriptionRef.get();

    if (subscriptionDoc.exists) {
      return NextResponse.json({
        success: true,
        message: "Subscription already exists",
        subscription: subscriptionDoc.data(),
      });
    }

    // Create trial subscription with 2 generations
    await subscriptionRef.set({
      userId,
      plan: "starter",
      credits: 2, // Free trial: 2 generations only
      maxCredits: 2,
      subscriptionStatus: "trialing",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "Trial subscription created successfully!",
      subscription: {
        userId,
        plan: "starter",
        credits: 2,
        maxCredits: 2,
        subscriptionStatus: "trialing",
      },
    });
  } catch (error: any) {
    console.error("Init subscription error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        details: error.stack,
      },
      { status: 500 }
    );
  }
}
