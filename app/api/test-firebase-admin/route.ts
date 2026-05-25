import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";

export async function GET(request: NextRequest) {
  try {
    console.log("🧪 Testing Firebase Admin SDK...");
    
    // Try to read subscriptions collection
    const subscriptionsSnapshot = await adminDb.collection("subscriptions").limit(1).get();
    
    console.log("✅ Firebase Admin SDK is working!");
    console.log(`📊 Found ${subscriptionsSnapshot.size} subscription(s)`);
    
    return NextResponse.json({
      success: true,
      message: "Firebase Admin SDK is working correctly!",
      subscriptionCount: subscriptionsSnapshot.size,
    });
  } catch (error: any) {
    console.error("❌ Firebase Admin SDK Error:", error);
    
    return NextResponse.json({
      success: false,
      error: error.message,
      code: error.code,
      details: error.toString(),
    }, { status: 500 });
  }
}
