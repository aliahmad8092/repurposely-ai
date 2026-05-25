"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Platform } from "@/lib/types";
import { useState } from "react";
import { useToast } from "@/contexts/ToastContext";

interface GeneratedContentProps {
  content: { platform: string; content: string; imageUrl?: string }[];
  generating: boolean;
  platforms: Platform[];
  onRegenerate?: (platform: string) => Promise<void>;
  regeneratingPlatform?: string | null;
  onGenerateImage?: (platform: string, content: string) => Promise<void>;
  generatingImagePlatform?: string | null;
  imageEligibility?: {
    canGenerate: boolean;
    reason?: string;
    remainingPlatforms?: number;
  };
}

export default function GeneratedContent({
  content,
  generating,
  platforms,
  onRegenerate,
  regeneratingPlatform,
  onGenerateImage,
  generatingImagePlatform,
  imageEligibility,
}: GeneratedContentProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { showToast } = useToast();

  const getPlatformInfo = (platformId: string) => {
    return platforms.find((p) => p.id === platformId);
  };

  const copyToClipboard = async (text: string, platformId: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(platformId);
      showToast("Content copied to clipboard!", "success");
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
      showToast("Failed to copy content. Please try again.", "error");
    }
  };

  const downloadAsText = (text: string, platformName: string) => {
    try {
      const blob = new Blob([text], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${platformName.replace(/\s+/g, "-").toLowerCase()}-content.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("Content downloaded successfully!", "success");
    } catch (err) {
      console.error("Failed to download:", err);
      showToast("Failed to download content. Please try again.", "error");
    }
  };

  const downloadImage = (imageUrl: string, platformName: string) => {
    try {
      const a = document.createElement("a");
      a.href = imageUrl;
      a.download = `${platformName.replace(/\s+/g, "-").toLowerCase()}-image.png`;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast("Image download started!", "success");
    } catch (err) {
      console.error("Failed to download image:", err);
      showToast("Failed to download image. Try right-clicking and saving.", "error");
    }
  };

  if (generating) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="card h-full flex flex-col items-center justify-center text-center"
      >
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mb-4"></div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">
          Generating Content...
        </h3>
        <p className="text-slate-600">
          AI is crafting platform-optimized content for you
        </p>
      </motion.div>
    );
  }

  if (content.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="card h-full flex flex-col items-center justify-center text-center"
      >
        <div className="text-6xl mb-4">✨</div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">
          Ready to Generate
        </h3>
        <p className="text-slate-600">
          Enter your content and select platforms to get started
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      <AnimatePresence mode="popLayout">
        {content.map((item, index) => {
          const platformInfo = getPlatformInfo(item.platform);
          const isCopied = copiedId === item.platform;
          const isRegenerating = regeneratingPlatform === item.platform;
          const isGeneratingImage = generatingImagePlatform === item.platform;

          return (
            <motion.div
              key={item.platform}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="card relative"
            >
              {isRegenerating && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center z-10">
                  <div className="flex flex-col items-center gap-2">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                    <p className="text-sm font-medium text-slate-700">
                      Regenerating...
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{platformInfo?.icon}</span>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {platformInfo?.name}
                  </h3>
                </div>

                <div className="flex gap-2">
                  {onRegenerate && (
                    <button
                      onClick={() => onRegenerate(item.platform)}
                      disabled={isRegenerating || generating}
                      className="px-3 py-1.5 text-sm bg-primary-100 hover:bg-primary-200 text-primary-700 rounded-md transition-colors cursor-pointer hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      🔄 Regenerate
                    </button>
                  )}
                  <button
                    onClick={() =>
                      copyToClipboard(item.content, item.platform)
                    }
                    disabled={isRegenerating}
                    className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors cursor-pointer hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isCopied ? "✓ Copied" : "Copy"}
                  </button>
                  <button
                    onClick={() =>
                      downloadAsText(item.content, platformInfo?.name || "")
                    }
                    disabled={isRegenerating}
                    className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors cursor-pointer hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Download
                  </button>
                </div>
              </div>

              {/* Text Content */}
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
                  {item.content}
                </pre>
              </div>

              {/* Image Section */}
              {item.imageUrl ? (
                /* Show generated image */
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4"
                >
                  <div className="border border-slate-200 rounded-lg overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-50 to-indigo-50 px-4 py-2 flex items-center justify-between border-b border-slate-200">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">🎨</span>
                        <span className="text-sm font-medium text-slate-700">
                          AI-Generated Image
                        </span>
                      </div>
                      <button
                        onClick={() => downloadImage(item.imageUrl!, platformInfo?.name || "")}
                        className="px-3 py-1 text-xs bg-white hover:bg-slate-50 text-slate-700 rounded-md border border-slate-200 transition-colors cursor-pointer"
                      >
                        ⬇️ Download Image
                      </button>
                    </div>
                    <img
                      src={item.imageUrl}
                      alt={`AI generated image for ${platformInfo?.name}`}
                      className="w-full h-auto"
                      loading="lazy"
                    />
                  </div>
                </motion.div>
              ) : (
                /* Show "Generate Image" button */
                onGenerateImage && (
                  <div className="mt-4">
                    {isGeneratingImage ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="border-2 border-dashed border-purple-300 rounded-lg p-6 bg-gradient-to-r from-purple-50/50 to-indigo-50/50"
                      >
                        <div className="flex flex-col items-center gap-3">
                          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600"></div>
                          <p className="text-sm font-medium text-purple-700">
                            Creating your image with DALL-E 3...
                          </p>
                          <p className="text-xs text-slate-500">
                            This may take 10-15 seconds
                          </p>
                        </div>
                      </motion.div>
                    ) : imageEligibility?.canGenerate ? (
                      <button
                        onClick={() => onGenerateImage(item.platform, item.content)}
                        disabled={!!generatingImagePlatform}
                        className="w-full border-2 border-dashed border-purple-300 hover:border-purple-500 rounded-lg p-4 bg-gradient-to-r from-purple-50/50 to-indigo-50/50 hover:from-purple-50 hover:to-indigo-50 transition-all cursor-pointer group disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <div className="flex items-center justify-center gap-3">
                          <span className="text-2xl group-hover:scale-110 transition-transform">🎨</span>
                          <div className="text-left">
                            <div className="text-sm font-semibold text-purple-700">
                              Generate Image
                            </div>
                            <div className="text-xs text-slate-500">
                              Create an AI-powered image for this post
                            </div>
                          </div>
                        </div>
                      </button>
                    ) : (
                      <div className="w-full border-2 border-dashed border-slate-200 rounded-lg p-4 bg-slate-50">
                        <div className="flex items-center justify-center gap-3">
                          <span className="text-2xl opacity-50">🎨</span>
                          <div className="text-left">
                            <div className="text-sm font-medium text-slate-500">
                              Image Generation
                            </div>
                            <div className="text-xs text-slate-400">
                              {imageEligibility?.reason || "Upgrade your plan to generate images"}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
