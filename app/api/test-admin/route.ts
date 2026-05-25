import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";

/**
 * Test endpoint to verify Firebase Admin SDK is working
 * Access: GET /api/test-admin
 */
export async function GET() {
  try {
    // Test Firebase Admin connection
    const testRef = adminDb.collection("_test").doc("connection");
    await testRef.set({
      timestamp: new Date(),
      status: "connected",
    });

    return NextResponse.json({
      success: true,
      message: "Firebase Admin SDK is working correctly!",
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Firebase Admin Test Error:", error);
    
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        code: error.code,
        details: error.stack,
      },
      { status: 500 }
    );
  }
}
