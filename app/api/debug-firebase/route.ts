import { NextResponse } from "next/server";

/**
 * Debug endpoint to check Firebase Admin environment variables
 * Access: GET /api/debug-firebase
 */
export async function GET() {
  try {
    const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
    const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
    const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY;

    return NextResponse.json({
      projectId: projectId || "NOT SET",
      clientEmail: clientEmail || "NOT SET",
      privateKeyLength: privateKey?.length || 0,
      privateKeyStartsWith: privateKey?.substring(0, 50) || "NOT SET",
      privateKeyEndsWith: privateKey?.substring(privateKey.length - 50) || "NOT SET",
      hasBackslashN: privateKey?.includes("\\n") || false,
      hasRealNewline: privateKey?.includes("\n") || false,
      firstFewChars: privateKey?.split('').slice(0, 100).map((c, i) => `${i}:${c.charCodeAt(0)}`).join(','),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        error: error.message,
        stack: error.stack,
      },
      { status: 500 }
    );
  }
}
