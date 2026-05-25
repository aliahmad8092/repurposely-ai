import * as admin from "firebase-admin";

if (!admin.apps.length) {
  try {
    // Get the private key and handle various formats
    let privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY || "";
    
    // Replace literal \n with actual newlines (handles both \\n and \n)
    privateKey = privateKey.replace(/\\n/g, "\n");
    
    // If still no newlines, try splitting on the text "\n"
    if (!privateKey.includes("\n") && privateKey.includes("\\n")) {
      privateKey = privateKey.split("\\n").join("\n");
    }
    
    console.log("🔑 Firebase Admin SDK initializing...");
    console.log("  - Project ID:", process.env.FIREBASE_ADMIN_PROJECT_ID);
    console.log("  - Client Email:", process.env.FIREBASE_ADMIN_CLIENT_EMAIL?.substring(0, 30) + "...");
    console.log("  - Private Key:", privateKey.includes("BEGIN PRIVATE KEY") ? "✅ Valid" : "❌ Invalid");

    // Initialize with explicit project ID in credential
    const credential = admin.credential.cert({
      projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
      clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
      privateKey: privateKey,
    });

    admin.initializeApp({
      credential: credential,
      projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
      databaseURL: `https://${process.env.FIREBASE_ADMIN_PROJECT_ID}.firebaseio.com`,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    });
    
    console.log("✅ Firebase Admin SDK initialized successfully!");
    
    // Test Firestore connection immediately
    admin.firestore().listCollections()
      .then(() => {
        console.log("✅ Firestore connection verified!");
      })
      .catch((err) => {
        console.error("❌ Firestore connection failed:", err.message);
        console.error("💡 This might mean:");
        console.error("   1. Firestore API is not enabled in Google Cloud Console");
        console.error("   2. Service account doesn't have Firestore permissions");
        console.error("   3. Firestore database is not initialized in Firebase Console");
      });
    
  } catch (error: any) {
    console.error("❌ Firebase admin initialization error:", error);
    console.error("Error details:", error.message);
  }
}

export const adminDb = admin.firestore();
export const adminAuth = admin.auth();
export const adminStorage = admin.storage();
export default admin;