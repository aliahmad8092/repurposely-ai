import { NextRequest, NextResponse } from "next/server";
import { generateContent } from "@/lib/ai/openai";
import { adminDb } from "@/lib/firebase/admin";
import { APP_CONFIG } from "@/lib/config/app";
import { FieldValue } from "firebase-admin/firestore";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { originalContent, platforms, brandProfile, userId, isRegeneration = false } = body;

    console.log("📝 Generation request received for user:", userId);

    // Validation
    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 401 }
      );
    }

    if (!originalContent || !originalContent.trim()) {
      return NextResponse.json(
        { error: "Original content is required" },
        { status: 400 }
      );
    }

    if (!platforms || !Array.isArray(platforms) || platforms.length === 0) {
      return NextResponse.json(
        { error: "At least one platform must be selected" },
        { status: 400 }
      );
    }

    if (originalContent.length < APP_CONFIG.content.minLength) {
      return NextResponse.json(
        { error: APP_CONFIG.content.minLengthError },
        { status: 400 }
      );
    }

    if (originalContent.length > APP_CONFIG.content.maxLength) {
      return NextResponse.json(
        { error: APP_CONFIG.content.maxLengthError },
        { status: 400 }
      );
    }

    // Check credits BEFORE generation (server-side validation)
    console.log("🔍 Checking subscription for user:", userId);
    
    let subscriptionDoc;
    let subscription;
    
    try {
      const subscriptionRef = adminDb.collection("subscriptions").doc(userId);
      subscriptionDoc = await subscriptionRef.get();
      
      if (!subscriptionDoc.exists) {
        console.log("⚠️ Subscription not found, creating trial subscription...");
        
        // Auto-create trial subscription with 2 credits
        const newSubscription = {
          userId,
          plan: "starter",
          credits: 2, // Trial: 2 generations only
          maxCredits: 2,
          subscriptionStatus: "trialing",
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        
        await subscriptionRef.set(newSubscription);
        subscription = newSubscription;
        
        console.log("✅ Trial subscription created with 2 free generations!");
      } else {
        subscription = subscriptionDoc.data();
      }
      console.log("✅ Subscription found:", { credits: subscription?.credits, maxCredits: subscription?.maxCredits });
    } catch (dbError: any) {
      console.error("❌ Database error:", dbError.message);
      console.error("Error code:", dbError.code);
      console.error("Error details:", dbError);
      
      // Return a more helpful error
      return NextResponse.json(
        { 
          error: "Database connection error. Please check Firebase configuration.",
          details: dbError.message,
          code: dbError.code
        },
        { status: 500 }
      );
    }
    
    if (!subscription || subscription.credits <= 0) {
      console.log("⚠️ No credits remaining");
      return NextResponse.json(
        { 
          error: "No credits remaining", 
          code: "NO_CREDITS",
          message: "You've used all your credits for this month. Upgrade your plan to continue."
        },
        { status: 403 }
      );
    }

    console.log("🤖 Generating content with OpenAI...");
    
    // Generate content using OpenAI with brand context
    const generatedContent = await generateContent({
      originalContent,
      platforms,
      brandProfile: brandProfile || null,
    });

    console.log("✅ Content generated successfully");
    console.log("💳 Deducting 1 credit...");

    // Deduct credit ONLY AFTER successful generation (atomic operation)
    let creditsRemaining = (subscription?.credits || 1) - 1;
    try {
      const subscriptionRef = adminDb.collection("subscriptions").doc(userId);
      await subscriptionRef.update({
        credits: FieldValue.increment(-1),
        updatedAt: new Date(),
      });
      console.log("✅ Credit deducted");
    } catch (updateError: any) {
      console.error("❌ Failed to deduct credit:", updateError.message);
    }

    // Save generation to history
    console.log("💾 Saving to history...");
    try {
      const generationData = {
        userId,
        originalContent,
        platforms,
        generatedContent,
        brandProfile: brandProfile || null,
        isRegeneration,
        createdAt: new Date(),
      };

      await adminDb.collection("generations").add(generationData);
      console.log("✅ Saved to history");
    } catch (saveError: any) {
      console.error("❌ Failed to save history:", saveError.message);
    }

    return NextResponse.json({
      success: true,
      data: generatedContent,
      creditsRemaining: creditsRemaining,
    });
  } catch (error: any) {
    console.error("❌ Generation API Error:", error);
    console.error("Error stack:", error.stack);
    
    return NextResponse.json(
      { error: error.message || "Failed to generate content" },
      { status: 500 }
    );
  }
}
