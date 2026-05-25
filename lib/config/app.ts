/**
 * Central Application Configuration
 * All app-wide constants, settings, and configuration
 * This is the single source of truth for the application
 */

export const APP_CONFIG = {
  // Application Identity
  name: "Repurposely AI",
  tagline: "Create once. Be everywhere.",
  description:
    "Transform your long-form content into platform-optimized formats using AI. Save time, increase reach, eliminate repetitive work.",
  version: "1.0.0",

  // URLs
  url: {
    production: process.env.NEXT_PUBLIC_APP_URL || "https://repurposely.ai",
    local: "http://localhost:3000",
  },

  // Content Limits
  content: {
    minLength: 50,
    maxLength: 10000,
    minLengthError: "Content must be at least 50 characters long",
    maxLengthError: "Content must not exceed 10,000 characters",
  },

  // Generation Settings
  generation: {
    creditsPerGeneration: 1,
    creditsPerRegeneration: 1,
    maxPlatformsPerGeneration: 6,
    estimatedTime: "5-15 seconds",
  },

  // OpenAI Settings
  ai: {
    model: "gpt-4o-mini",
    temperature: 0.8,
    maxTokens: 1500,
    timeout: 30000, // 30 seconds
  },

  // UI Settings
  ui: {
    animationDuration: 300,
    toastDuration: 3000,
    carouselAutoplayInterval: 5000,
  },

  // Support
  support: {
    email: "support@repurposely.ai",
    twitter: "@repurposelyai",
  },

  // Features Flags
  features: {
    darkMode: false, // Coming soon
    aiTools: false, // Coming soon
    teamCollaboration: false, // Coming soon
    analytics: false, // Coming soon
  },
} as const;

export default APP_CONFIG;
