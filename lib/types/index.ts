import { Timestamp } from "firebase/firestore";

export interface User {
  uid: string;
  email: string | null;
}

export interface UserSubscription {
  userId: string;
  plan: "starter" | "pro" | "agency";
  credits: number;
  maxCredits: number;
  paddleSubscriptionId?: string;
  paddleCustomerId?: string;
  subscriptionStatus?: "active" | "canceled" | "past_due" | "paused" | "trialing";
  currentPeriodEnd?: Timestamp | Date;
  renewalDate?: Timestamp | Date;
  createdAt: Timestamp | Date;
  updatedAt: Timestamp | Date;
}

export interface BrandProfile {
  userId: string;
  brandName?: string;
  tone: string;
  niche: string;
  targetAudience: string;
  writingStyleNotes: string;
  visualStyle?: string;
  colors?: string;
  createdAt: Timestamp | Date;
  updatedAt: Timestamp | Date;
}

export const TONE_OPTIONS = [
  { value: "professional", label: "Professional" },
  { value: "casual", label: "Casual" },
  { value: "bold", label: "Bold" },
  { value: "witty", label: "Witty" },
  { value: "authoritative", label: "Authoritative" },
  { value: "friendly", label: "Friendly" },
  { value: "inspirational", label: "Inspirational" },
];

export const NICHE_OPTIONS = [
  { value: "real-estate", label: "Real Estate" },
  { value: "fitness", label: "Fitness & Wellness" },
  { value: "saas", label: "SaaS & Tech" },
  { value: "coaching", label: "Coaching & Consulting" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "finance", label: "Finance & Investing" },
  { value: "marketing", label: "Marketing & Advertising" },
  { value: "education", label: "Education & Training" },
  { value: "healthcare", label: "Healthcare" },
  { value: "other", label: "Other" },
];

export const AUDIENCE_OPTIONS = [
  { value: "founders", label: "Founders & Entrepreneurs" },
  { value: "gen-z", label: "Gen Z" },
  { value: "millennials", label: "Millennials" },
  { value: "b2b", label: "B2B Professionals" },
  { value: "b2c", label: "B2C Consumers" },
  { value: "students", label: "Students" },
  { value: "executives", label: "Executives" },
  { value: "general", label: "General Audience" },
];

export interface Platform {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const PLATFORMS: Platform[] = [
  {
    id: "instagram",
    name: "Instagram Reels",
    icon: "📸",
    description: "Engaging caption for Reels",
  },
  {
    id: "linkedin",
    name: "LinkedIn Post",
    icon: "💼",
    description: "Professional thought leadership",
  },
  {
    id: "twitter",
    name: "Twitter/X Thread",
    icon: "🐦",
    description: "Viral thread format",
  },
  {
    id: "email",
    name: "Email Newsletter",
    icon: "📧",
    description: "Compelling newsletter copy",
  },
  {
    id: "blog",
    name: "Blog Outline",
    icon: "📝",
    description: "Structured blog outline",
  },
  {
    id: "facebook",
    name: "Facebook Post",
    icon: "👥",
    description: "Engaging Facebook content",
  },
];

export interface GeneratedContent {
  platform: string;
  content: string;
  imageUrl?: string; // NEW: URL to generated image
  imagePrompt?: string; // NEW: Prompt used for image generation
}

export interface Generation {
  id?: string;
  userId: string;
  originalContent: string;
  platforms: string[];
  generatedContent: GeneratedContent[];
  imagesGenerated?: boolean; // NEW: Flag to indicate if images were generated
  createdAt: Timestamp | Date;
}
