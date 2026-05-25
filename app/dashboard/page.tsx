"use client";

import { useState, useEffect } from "react";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { PLATFORMS } from "@/lib/types";
import { saveGeneration, getUserGenerations } from "@/lib/firebase/firestore";
import { getBrandProfile } from "@/lib/firebase/brandProfile";
import { useToast } from "@/contexts/ToastContext";
import { APP_CONFIG } from "@/lib/config/app";
import type { ContentGeneration } from "@/lib/firebase/firestore";
import type { BrandProfile } from "@/lib/types";
import ContentInput from "@/components/ContentInput";
import PlatformSelector from "@/components/PlatformSelector";
import GeneratedContent from "@/components/GeneratedContent";
import GenerationHistory from "@/components/GenerationHistory";
import FixSubscriptionButton from "@/components/FixSubscriptionButton";
import UpgradeReminder from "@/components/UpgradeReminder";
import Link from "next/link";

export default function DashboardPage() {
  const { user, loading } = useProtectedRoute();
  const router = useRouter();
  const { showToast } = useToast();

  const [originalContent, setOriginalContent] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [generatedContent, setGeneratedContent] = useState<
    { platform: string; content: string; imageUrl?: string }[]
  >([]);
  const [generating, setGenerating] = useState(false);
  const [regeneratingPlatform, setRegeneratingPlatform] = useState<string | null>(null);
  const [generatingImagePlatform, setGeneratingImagePlatform] = useState<string | null>(null);
  const [history, setHistory] = useState<ContentGeneration[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [brandProfile, setBrandProfile] = useState<BrandProfile | null>(null);
  const [subscriptionError, setSubscriptionError] = useState(false);
  const [showUpgradeReminder, setShowUpgradeReminder] = useState(false);
  const [isFirstGeneration, setIsFirstGeneration] = useState(true);
  const [imageEligibility, setImageEligibility] = useState<{
    canGenerate: boolean;
    reason?: string;
    remainingPlatforms?: number;
  }>({ canGenerate: true });

  // Load user's generation history and brand profile
  useEffect(() => {
    if (user) {
      loadHistory();
      loadBrandProfile();
    }
  }, [user]);

  const loadHistory = async () => {
    if (!user) return;

    try {
      setLoadingHistory(true);
      const generations = await getUserGenerations(user.uid);
      setHistory(generations);
      
      // Determine if this is the user's first generation (for image eligibility)
      if (generations.length === 0) {
        setIsFirstGeneration(true);
        setImageEligibility({ canGenerate: true, remainingPlatforms: 1 });
      } else {
        setIsFirstGeneration(false);
        // For trial users, disable image generation after first generation
        // For paid users, always allow
        setImageEligibility({ 
          canGenerate: true, // Will be refined after subscription check
          remainingPlatforms: undefined 
        });
      }
    } catch (err) {
      console.error("Failed to load history:", err);
      showToast("Failed to load history. Please refresh the page.", "error");
    } finally {
      setLoadingHistory(false);
    }
  };

  const loadBrandProfile = async () => {
    if (!user) return;

    try {
      const profile = await getBrandProfile(user.uid);
      setBrandProfile(profile);
    } catch (err) {
      console.error("Failed to load brand profile:", err);
    }
  };

  const handleGenerate = async () => {
    if (!originalContent.trim()) {
      showToast("Please enter some content to repurpose", "warning");
      return;
    }

    if (originalContent.length < APP_CONFIG.content.minLength) {
      showToast(APP_CONFIG.content.minLengthError, "warning");
      return;
    }

    if (originalContent.length > APP_CONFIG.content.maxLength) {
      showToast(APP_CONFIG.content.maxLengthError, "warning");
      return;
    }

    if (selectedPlatforms.length === 0) {
      showToast("Please select at least one platform", "warning");
      return;
    }

    setGenerating(true);
    setGeneratedContent([]);
    setSubscriptionError(false);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          originalContent,
          platforms: selectedPlatforms,
          brandProfile,
          userId: user?.uid,
        }),
      });

      let result;
      try {
        result = await response.json();
      } catch (parseError) {
        console.error("Failed to parse API response. API may be returning HTML error page.");
        console.error("Response status:", response.status);
        const text = await response.text();
        console.error("Response body:", text.substring(0, 500));
        showToast("Server error. Please check your Firebase Admin SDK configuration.", "error");
        throw new Error("Server configuration error");
      }

      if (!response.ok) {
        console.error("API Error Response:", result);
        console.error("Response Status:", response.status);
        
        // Check for subscription error
        if (result.error && result.error.includes("Subscription not found")) {
          setSubscriptionError(true);
          showToast("Your subscription is missing. Please click the button below to fix it.", "error");
          return;
        }
        
        if (result.code === "NO_CREDITS") {
          setShowUpgradeReminder(true);
          showToast("You've used all your trial credits. Please upgrade to continue! 💜", "warning");
          return;
        } else {
          const errorMsg = result.error || result.message || "Failed to generate content";
          showToast(errorMsg, "error");
          throw new Error(errorMsg);
        }
        return;
      }

      setGeneratedContent(result.data);
      showToast(
        `Content generated successfully! ${result.creditsRemaining} credits remaining.`,
        "success"
      );

      // Save to Firestore
      if (user) {
        await saveGeneration({
          userId: user.uid,
          originalContent,
          platforms: selectedPlatforms,
          generatedContent: result.data,
        });

        // Reload history
        await loadHistory();
      }
    } catch (err: any) {
      console.error("Generation error:", err);
      showToast(err.message || "Failed to generate content. Please try again.", "error");
    } finally {
      setGenerating(false);
    }
  };

  const handleRegenerate = async (platform: string) => {
    if (!user) return;

    setRegeneratingPlatform(platform);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          originalContent,
          platforms: [platform],
          brandProfile,
          userId: user.uid,
          isRegeneration: true,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.code === "NO_CREDITS") {
          showToast(result.message, "error");
          setTimeout(() => router.push("/dashboard/pricing"), 2000);
        } else {
          throw new Error(result.error || "Failed to regenerate content");
        }
        return;
      }

      // Update the specific platform content
      setGeneratedContent((prev) =>
        prev.map((item) =>
          item.platform === platform
            ? { platform, content: result.data[0].content }
            : item
        )
      );

      showToast(
        `Content regenerated! ${result.creditsRemaining} credits remaining.`,
        "success"
      );

      // Save updated generation to Firestore
      await saveGeneration({
        userId: user.uid,
        originalContent,
        platforms: [platform],
        generatedContent: result.data,
      });

      await loadHistory();
    } catch (err: any) {
      console.error("Regeneration error:", err);
      showToast(err.message || "Failed to regenerate content. Please try again.", "error");
    } finally {
      setRegeneratingPlatform(null);
    }
  };

  const handleReset = () => {
    setOriginalContent("");
    setSelectedPlatforms([]);
    setGeneratedContent([]);
  };

  const handleGenerateImage = async (platform: string, contentText: string) => {
    if (!user) return;

    setGeneratingImagePlatform(platform);

    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          platform,
          contentText,
          userId: user.uid,
          tone: brandProfile?.tone || "professional",
          niche: brandProfile?.niche || "general",
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.code === "TRIAL_IMAGE_LIMIT") {
          // Update eligibility for trial users
          setImageEligibility({
            canGenerate: false,
            reason: result.message || "Upgrade to generate more images",
          });
          showToast(result.message || "Upgrade your plan to generate more images!", "warning");
        } else {
          showToast(result.error || "Failed to generate image", "error");
        }
        return;
      }

      // Update the content with the image URL
      setGeneratedContent((prev) =>
        prev.map((item) =>
          item.platform === platform
            ? { ...item, imageUrl: result.data.imageUrl }
            : item
        )
      );

      // After successful trial image, disable further trial images
      if (isFirstGeneration) {
        setImageEligibility({
          canGenerate: false,
          reason: "Free trial allows 1 image. Upgrade for unlimited!",
        });
      }

      showToast("Image generated successfully! 🎨", "success");
    } catch (err: any) {
      console.error("Image generation error:", err);
      showToast(err.message || "Failed to generate image. Please try again.", "error");
    } finally {
      setGeneratingImagePlatform(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Content Generator
            </h1>
            <p className="text-slate-600">
              Transform your content for multiple platforms instantly
            </p>
          </div>
          
          {!brandProfile && (
            <Link
              href="/dashboard/settings"
              className="px-4 py-2 bg-indigo-50 text-primary-600 rounded-lg border-2 border-primary-200 hover:bg-indigo-100 transition-colors text-sm font-medium cursor-pointer whitespace-nowrap"
            >
              ⚙️ Set up brand voice
            </Link>
          )}
        </div>

        {/* Subscription Error Banner */}
        {subscriptionError && (
          <div className="mb-8">
            <FixSubscriptionButton />
          </div>
        )}

        {/* Upgrade Reminder - Show when credits exhausted */}
        {showUpgradeReminder && (
          <div className="mb-8">
            <UpgradeReminder />
          </div>
        )}

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Input */}
          <div className="space-y-6">
            <ContentInput
              value={originalContent}
              onChange={setOriginalContent}
              disabled={generating}
            />

            <PlatformSelector
              platforms={PLATFORMS}
              selectedPlatforms={selectedPlatforms}
              onChange={setSelectedPlatforms}
              disabled={generating}
            />

            <div className="flex gap-4">
              <button
                onClick={handleGenerate}
                disabled={generating}
                className="btn-primary flex-1"
              >
                {generating ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Generating...
                  </span>
                ) : (
                  "Generate Content"
                )}
              </button>

              {(originalContent || selectedPlatforms.length > 0) && (
                <button
                  onClick={handleReset}
                  disabled={generating}
                  className="btn-secondary"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Right Column - Output */}
          <div>
            <GeneratedContent
              content={generatedContent}
              generating={generating}
              platforms={PLATFORMS}
              onRegenerate={handleRegenerate}
              regeneratingPlatform={regeneratingPlatform}
              onGenerateImage={handleGenerateImage}
              generatingImagePlatform={generatingImagePlatform}
              imageEligibility={imageEligibility}
            />
          </div>
        </div>

        {/* History Section */}
        <div className="mt-16">
          <GenerationHistory
            history={history}
            loading={loadingHistory}
            platforms={PLATFORMS}
          />
        </div>
      </motion.div>
    </div>
  );
}
