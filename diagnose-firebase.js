// Quick test to diagnose Firebase Admin SDK key issue

const admin = require("firebase-admin");

console.log("🔍 Diagnosing Firebase Admin SDK...\n");

try {
  // Get credentials from environment
  require('dotenv').config({ path: '.env.local' });
  
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  let privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY || "";
  
  // Fix private key format
  privateKey = privateKey.replace(/\\n/g, "\n");
  
  console.log("📋 Current Configuration:");
  console.log("  Project ID:", projectId);
  console.log("  Client Email:", clientEmail);
  console.log("  Private Key Length:", privateKey.length);
  console.log("  Private Key Preview:", privateKey.substring(0, 50) + "...");
  console.log("");
  
  // Initialize Firebase Admin
  console.log("⚙️  Initializing Firebase Admin SDK...");
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId,
      clientEmail,
      privateKey,
    }),
    projectId: projectId,
  });
  console.log("✅ Firebase Admin SDK initialized\n");
  
  // Test Firestore connection
  console.log("🔌 Testing Firestore connection...");
  admin.firestore().listCollections()
    .then((collections) => {
      console.log("✅ SUCCESS! Firestore is working!");
      console.log(`📚 Found ${collections.length} collection(s):`);
      collections.forEach(col => console.log(`   - ${col.id}`));
      process.exit(0);
    })
    .catch((error) => {
      console.log("❌ FAILED! Firestore connection error\n");
      console.log("Error Details:");
      console.log("  Code:", error.code);
      console.log("  Message:", error.message);
      
      if (error.code === 7) {
        console.log("\n💡 Diagnosis: PERMISSION_DENIED");
        console.log("   - Firestore API might not be enabled");
        console.log("   - Service account doesn't have Firestore permissions");
      } else if (error.code === 16) {
        console.log("\n💡 Diagnosis: UNAUTHENTICATED");
        console.log("   - Your service account key is EXPIRED or INVALID");
        console.log("   - You need to download a NEW key from Firebase Console");
        console.log("\n🔧 FIX:");
        console.log("   1. Go to: https://console.firebase.google.com");
        console.log("   2. Project Settings → Service Accounts");
        console.log("   3. Click 'Generate new private key'");
        console.log("   4. Save as: serviceAccountKey.json");
        console.log("   5. Run: node fix-firebase-key.js");
        console.log("   6. Restart your dev server");
      }
      
      process.exit(1);
    });
  
} catch (error) {
  console.log("❌ Initialization Error:");
  console.log(error.message);
  process.exit(1);
}
