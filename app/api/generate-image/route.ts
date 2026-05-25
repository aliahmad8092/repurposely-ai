import { NextRequest, NextResponse } from "next/server";
import { 
  generatePlatformImage, 
  validateImageEligibility 
} from "@/services/geminiImageService";
import { adminDb } from "@/lib/firebase/admin";
import { getBrandProfile } from "@/lib/firebase/brandProfile";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { platform, contentText, userId, tone, niche } = body;

    console.log("🎨 Image generation request for:", platform, "by user:", userId);

    // Validation
    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 401 }
      );
    }

    if (!platform) {
      return NextResponse.json(
        { error: "Platform is required" },
        { status: 400 }
      );
    }

    if (!contentText) {
      return NextResponse.json(
        { error: "Content text is required" },
        { status: 400 }
      );
    }

    // Check subscription and image generation eligibility
    console.log("🔍 Checking image generation eligibility...");

    let subscription;
    try {
      const subscriptionRef = adminDb.collection("subscriptions").doc(userId);
      const subscriptionDoc = await subscriptionRef.get();

      if (!subscriptionDoc.exists) {
        return NextResponse.json(
          { error: "Subscription not found" },
          { status: 404 }
        );
      }

      subscription = subscriptionDoc.data();
    } catch (dbError: any) {
      console.error("❌ Database error:", dbError.message);
      return NextResponse.json(
        { error: "Database connection error" },
        { status: 500 }
      );
    }

    // Trial user restrictions
    const isTrial = subscription?.subscriptionStatus === "trialing";

    // Check how many generations and images the user has made
    const generationsSnapshot = await adminDb
      .collection("generations")
      .where("userId", "==", userId)
      .get();

    const imagesSnapshot = await adminDb
      .collection("generatedImages")
      .where("userId", "==", userId)
      .get();

    const totalGenerations = generationsSnapshot.size;
    const totalImages = imagesSnapshot.size;

    // TRIAL RULE: Only 1 image per generation session
    if (isTrial) {
      // Check if user already generated an image in last 2 minutes (same generation session)
      const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
      const recentImages = imagesSnapshot.docs.filter(doc => {
        const createdAt = doc.data().createdAt?.toDate();
        return createdAt && createdAt > twoMinutesAgo;
      });

      if (recentImages.length > 0) {
        return NextResponse.json(
          {
            error: "You can only generate 1 image per content generation. Generate new content to create another image.",
            code: "TRIAL_ONE_IMAGE_PER_GENERATION",
            message: "Free trial: 1 image per generation only. Generate new content or upgrade for unlimited!",
          },
          { status: 403 }
        );
      }

      // Check total image limit (2 images max for trial)
      if (totalImages >= 2) {
        return NextResponse.json(
          {
            error: "Free trial allows 2 images total (1 per generation). Upgrade for unlimited!",
            code: "TRIAL_IMAGE_LIMIT",
            message: "You've used your 2 free images. Upgrade to generate unlimited images!",
          },
          { status: 403 }
        );
      }
    }

    // Validate eligibility using the service function
    const eligibility = validateImageEligibility(
      subscription,
      totalGenerations,
      totalImages
    );

    if (!eligibility.canGenerate) {
      return NextResponse.json(
        {
          error: eligibility.reason,
          code: "TRIAL_IMAGE_LIMIT",
          message: eligibility.reason || "Upgrade to generate more images!",
        },
        { status: 403 }
      );
    }

    // Fetch brand profile for enriched prompts
    let brandProfile = null;
    try {
      brandProfile = await getBrandProfile(userId);
    } catch (err) {
      console.log("No brand profile found, using defaults");
    }

    console.log("🤖 Generating image with AI...");

    // Generate the image with brand-aware prompts
    const generatedImage = await generatePlatformImage({
      userId,
      platform,
      contentText,
      brandProfile,
      includeText: false,
    });

    console.log("✅ Image generated successfully");

    // Store image record in Firestore
    try {
      await adminDb.collection("generatedImages").add({
        userId,
        platform,
        imageUrl: generatedImage.imageUrl,
        storagePath: generatedImage.storagePath,
        imagePrompt: generatedImage.prompt,
        dimensions: generatedImage.dimensions,
        isTrial,
        createdAt: new Date(),
      });
      console.log("💾 Image record saved");
    } catch (saveError: any) {
      console.error("❌ Failed to save image record:", saveError.message);
    }

    return NextResponse.json({
      success: true,
      data: {
        imageUrl: generatedImage.imageUrl,
        prompt: generatedImage.prompt,
        platform: generatedImage.platform,
        dimensions: generatedImage.dimensions,
      },
    });
  } catch (error: any) {
    console.error("❌ Image Generation API Error:", error);

    return NextResponse.json(
      { error: error.message || "Failed to generate image" },
      { status: 500 }
    );
  }
}
