import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";

/**
 * Get current user's Firebase UID from session
 * This is a helper endpoint to get the user ID
 */
export async function GET() {
  try {
    // List all users to help debug
    const subscriptionsSnapshot = await adminDb.collection("subscriptions").limit(10).get();
    
    const subscriptions = subscriptionsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    return NextResponse.json({
      success: true,
      message: "Subscription records found",
      count: subscriptions.length,
      subscriptions: subscriptions,
    });
  } catch (error: any) {
    console.error("Get subscriptions error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
