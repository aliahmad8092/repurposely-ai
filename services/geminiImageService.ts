/**
 * Hugging Face Image Generation Service (FREE)
 * 
 * Uses Stable Diffusion via Hugging Face Inference API
 * 
 * Requirements:
 * - FREE Hugging Face API key (get at: https://huggingface.co/settings/tokens)
 * 
 * Cost: FREE (no billing required)
 * 
 * Features:
 * - Platform-specific image dimensions
 * - Brand profile integration
 * - Firebase Storage integration
 * - Trial vs Paid user handling
 * - Comprehensive error handling
 */

import { adminStorage } from "@/lib/firebase/admin";
import { BrandProfile } from "@/lib/types";

/**
 * Platform-specific image specifications
 * Optimized for social media best practices
 */
export const PLATFORM_IMAGE_SPECS = {
  instagram: {
    width: 1080,
    height: 1080,
    aspectRatio: "1:1",
    style: "vibrant and eye-catching",
    description: "Instagram Post - Square format for maximum engagement",
  },
  linkedin: {
    width: 1200,
    height: 627,
    aspectRatio: "1.91:1",
    style: "professional and trustworthy",
    description: "LinkedIn Post - Professional landscape format",
  },
  twitter: {
    width: 1600,
    height: 900,
    aspectRatio: "16:9",
    style: "bold and attention-grabbing",
    description: "Twitter/X Post - Wide landscape format",
  },
  facebook: {
    width: 1200,
    height: 630,
    aspectRatio: "1.91:1",
    style: "engaging and shareable",
    description: "Facebook Post - Optimized for feed",
  },
  email: {
    width: 1200,
    height: 630,
    aspectRatio: "1.91:1",
    style: "clean and professional",
    description: "Email Newsletter - Hero image format",
  },
  blog: {
    width: 1200,
    height: 630,
    aspectRatio: "1.91:1",
    style: "editorial and polished",
    description: "Blog Post - Featured image format",
  },
};

export interface GenerateImageParams {
  userId: string;
  platform: string;
  contentText: string;
  brandProfile?: BrandProfile | null;
  includeText?: boolean;
}

export interface GeneratedImageResult {
  imageUrl: string;
  storagePath: string;
  prompt: string;
  platform: string;
  dimensions: {
    width: number;
    height: number;
  };
}

/**
 * Create enriched image generation prompt using brand profile
 */
function createEnrichedPrompt(params: GenerateImageParams): string {
  const { platform, contentText, brandProfile, includeText = false } = params;
  
  const specs = PLATFORM_IMAGE_SPECS[platform as keyof typeof PLATFORM_IMAGE_SPECS] 
    || PLATFORM_IMAGE_SPECS.instagram;

  // Extract content summary (first 150 chars)
  const contentSummary = extractContentSummary(contentText);

  // Build brand context
  const brandContext = brandProfile 
    ? `
Brand Identity:
- Brand: ${brandProfile.brandName || "Professional Brand"}
- Niche: ${brandProfile.niche || "general"}
- Tone: ${brandProfile.tone || "professional"}
- Audience: ${brandProfile.targetAudience || "general audience"}
- Visual Style: ${brandProfile.visualStyle || "modern and clean"}
- Brand Colors: ${brandProfile.colors || "vibrant and professional"}
`
    : `
Brand Identity: Professional, modern, clean aesthetic
`;

  // Construct comprehensive prompt
  const prompt = `Create a professional ${specs.style} social media image for ${platform}.

Content Theme: ${contentSummary}
${brandContext}

Visual Requirements:
- Dimensions: ${specs.width}x${specs.height} (${specs.aspectRatio})
- Style: ${specs.style}
- High-quality, professional composition
- Modern, clean design aesthetic
- Eye-catching and engaging
- Platform-optimized for ${platform}
${includeText ? `- Include minimal text overlay with key message from content` : `- NO text overlays or watermarks`}
- No visible borders or frames
- Professional lighting and color grading
- Suitable for ${specs.description}

Design Style: Photo-realistic or modern digital art with professional polish, proper color harmony, and engaging visual appeal that resonates with the target audience.`;

  return prompt;
}

/**
 * Extract meaningful content summary from text
 */
function extractContentSummary(content: string): string {
  // Remove markdown formatting
  let cleaned = content
    .replace(/\*\*HOOK:\*\*/gi, "")
    .replace(/\*\*BODY:\*\*/gi, "")
    .replace(/\*\*CTA:\*\*/gi, "")
    .replace(/\*\*/g, "")
    .replace(/#/g, "")
    .trim();

  // Get first meaningful sentence or 150 chars
  const lines = cleaned.split("\n").filter((line) => line.trim().length > 20);
  const firstLine = lines[0] || cleaned;

  return firstLine.substring(0, 150).trim();
}

/**
 * Generate image using Hugging Face Stable Diffusion (FREE)
 */
export async function generateImageWithGemini(
  params: GenerateImageParams
): Promise<GeneratedImageResult> {
  try {
    const { userId, platform, brandProfile } = params;
    const specs = PLATFORM_IMAGE_SPECS[platform as keyof typeof PLATFORM_IMAGE_SPECS] 
      || PLATFORM_IMAGE_SPECS.instagram;

    // Create enriched prompt
    const prompt = createEnrichedPrompt(params);

    console.log(`🎨 Generating ${platform} image with Stable Diffusion (FREE via Hugging Face)...`);
    console.log(`📐 Target dimensions: ${specs.width}x${specs.height}`);

    // Get Hugging Face API key
    const HF_API_KEY = process.env.HUGGINGFACE_API_KEY;
    
    if (!HF_API_KEY) {
      throw new Error("HUGGINGFACE_API_KEY not found. Please add it to your .env.local file. Get your FREE key at: https://huggingface.co/settings/tokens");
    }

    // Call Hugging Face Inference API (FREE)
    const response = await fetch(
      "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2-1",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${HF_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            negative_prompt: "low quality, blurry, watermark, text, logo, signature, username, distorted, ugly, bad anatomy, deformed",
            num_inference_steps: 30,
            guidance_scale: 7.5,
            width: 512, // Stable Diffusion default
            height: 512,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      
      // Better error messages
      if (response.status === 401) {
        throw new Error("Invalid Hugging Face API key. Get a FREE key at: https://huggingface.co/settings/tokens");
      }
      if (response.status === 503) {
        throw new Error("Hugging Face model is loading. Please try again in 30 seconds.");
      }
      
      throw new Error(`Hugging Face API error: ${response.status} - ${errorText}`);
    }

    // Get image buffer from response
    const imageBuffer = Buffer.from(await response.arrayBuffer());

    // Verify we got valid image data
    if (imageBuffer.length < 1000) {
      throw new Error("Invalid image data received from Hugging Face");
    }

    console.log("✅ Image generated successfully with Stable Diffusion (FREE)");

    // Upload to Firebase Storage
    const imageUrl = await uploadImageToStorage(imageBuffer, userId, platform);

    const storagePath = `images/${userId}/${platform}_${Date.now()}.png`;

    return {
      imageUrl,
      storagePath,
      prompt,
      platform,
      dimensions: {
        width: specs.width,
        height: specs.height,
      },
    };

  } catch (error: any) {
    console.error("❌ Image generation error:", error);
    
    // User-friendly error messages
    if (error.message.includes("HUGGINGFACE_API_KEY")) {
      throw new Error("Missing Hugging Face API key. Get your FREE key at: https://huggingface.co/settings/tokens and add to .env.local");
    }
    
    throw new Error(error.message || "Failed to generate image");
  }
}

/**
 * Upload generated image to Firebase Storage
 */
async function uploadImageToStorage(
  imageBuffer: Buffer,
  userId: string,
  platform: string
): Promise<string> {
  try {
    const timestamp = Date.now();
    const filename = `images/${userId}/${platform}_${timestamp}.png`;

    const bucket = adminStorage.bucket();
    const file = bucket.file(filename);

    await file.save(imageBuffer, {
      metadata: {
        contentType: "image/png",
        metadata: {
          userId,
          platform,
          generatedAt: new Date().toISOString(),
        },
      },
    });

    // Make file publicly accessible
    await file.makePublic();

    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${filename}`;

    console.log(`✅ Image uploaded to Firebase Storage: ${filename}`);
    return publicUrl;

  } catch (error: any) {
    console.error("❌ Firebase Storage upload error:", error);
    throw new Error(error.message || "Failed to upload image to storage");
  }
}

/**
 * Generate platform-optimized image with full workflow
 * This is the main function to call from API routes
 */
export async function generatePlatformImage(
  params: GenerateImageParams
): Promise<GeneratedImageResult> {
  try {
    // Generate image with Gemini
    const result = await generateImageWithGemini(params);

    return result;

  } catch (error: any) {
    console.error("❌ Platform image generation error:", error);
    throw new Error(error.message || "Failed to generate platform image");
  }
}

/**
 * Validate user eligibility for image generation
 * 
 * Trial Users: 2 generations, 1 image per generation (2 images total, 1 platform each)
 * Paid Users: Unlimited
 */
export function validateImageEligibility(
  subscription: any,
  totalGenerations: number,
  totalImages: number
): { canGenerate: boolean; reason?: string } {
  const isTrial = subscription?.subscriptionStatus === "trialing";

  if (!isTrial) {
    // Paid users can always generate images
    return { canGenerate: true };
  }

  // Trial users: Can generate images for 2 generations
  if (totalGenerations > 2) {
    return {
      canGenerate: false,
      reason: "Free trial allows images for your first 2 generations only. Upgrade for unlimited!",
    };
  }

  // Trial users: Maximum 2 images total (1 per generation)
  if (totalImages >= 2) {
    return {
      canGenerate: false,
      reason: "Free trial allows 2 images (1 per generation). Upgrade for unlimited!",
    };
  }

  return { canGenerate: true };
}
