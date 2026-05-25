"use client";

import { motion } from "framer-motion";
import { Platform } from "@/lib/types";

interface PlatformSelectorProps {
  platforms: Platform[];
  selectedPlatforms: string[];
  onChange: (platforms: string[]) => void;
  disabled?: boolean;
}

export default function PlatformSelector({
  platforms,
  selectedPlatforms,
  onChange,
  disabled,
}: PlatformSelectorProps) {
  const togglePlatform = (platformId: string) => {
    if (selectedPlatforms.includes(platformId)) {
      onChange(selectedPlatforms.filter((id) => id !== platformId));
    } else {
      onChange([...selectedPlatforms, platformId]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="card"
    >
      <label className="block text-lg font-semibold text-slate-900 mb-3">
        Select Platforms
      </label>
      <p className="text-sm text-slate-600 mb-4">
        Choose where you want to repurpose your content
      </p>

      <div className="space-y-3">
        {platforms.map((platform) => {
          const isSelected = selectedPlatforms.includes(platform.id);

          return (
            <motion.button
              key={platform.id}
              onClick={() => togglePlatform(platform.id)}
              disabled={disabled}
              whileHover={{ scale: disabled ? 1 : 1.02 }}
              whileTap={{ scale: disabled ? 1 : 0.98 }}
              className={`
                w-full p-4 rounded-lg border-2 transition-all duration-200 text-left
                ${
                  isSelected
                    ? "border-primary-500 bg-primary-50 shadow-sm"
                    : "border-slate-200 bg-white hover:border-primary-300 hover:shadow-md"
                }
                ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
              `}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{platform.icon}</span>
                  <div>
                    <div className="font-semibold text-slate-900">
                      {platform.name}
                    </div>
                    <div className="text-sm text-slate-600">
                      {platform.description}
                    </div>
                  </div>
                </div>
                <div
                  className={`
                  w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                  ${
                    isSelected
                      ? "border-primary-600 bg-primary-600"
                      : "border-slate-300"
                  }
                `}
                >
                  {isSelected && (
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                  )}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {selectedPlatforms.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-sm text-slate-600"
        >
          {selectedPlatforms.length} platform
          {selectedPlatforms.length !== 1 ? "s" : ""} selected
        </motion.div>
      )}
    </motion.div>
  );
}
