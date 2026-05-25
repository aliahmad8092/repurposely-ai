/**
 * Paddle Billing Configuration
 * 
 * Paddle is used as Merchant of Record for all billing operations.
 * This file contains all Paddle-related configuration and pricing plans.
 */

export interface PaddlePricingPlan {
  id: "starter" | "pro" | "agency";
  name: string;
  description: string;
  price: number;
  currency: string;
  interval: "month" | "year";
  credits: number;
  paddlePriceId: string;
  features: string[];
  popular?: boolean;
  badge?: string;
}

/**
 * Paddle Environment Configuration
 * 
 * IMPORTANT: Set these in your .env.local file
 * 
 * Server-side:
 * - PADDLE_API_KEY: Your Paddle API key for backend operations
 * - PADDLE_WEBHOOK_SECRET: Secret for verifying webhook signatures
 * 
 * Client-side:
 * - NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: Public token for Paddle.js
 * - NEXT_PUBLIC_PADDLE_ENVIRONMENT: 'sandbox' or 'production'
 */
export const PADDLE_CONFIG = {
  // Client-side configuration
  clientToken: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN || "",
  environment: (process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT as "sandbox" | "production") || "sandbox",
  
  // Server-side configuration (DO NOT expose to client)
  apiKey: process.env.PADDLE_API_KEY || "",
  webhookSecret: process.env.PADDLE_WEBHOOK_SECRET || "",
  
  // Feature flags
  features: {
    testMode: process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT === "sandbox",
  },
} as const;

/**
 * Paddle Pricing Plans
 * 
 * SETUP INSTRUCTIONS:
 * 1. Go to Paddle Dashboard → Catalog → Products
 * 2. Create a product for each plan
 * 3. Create a price for each product
 * 4. Copy the price ID (starts with "pri_")
 * 5. Update paddlePriceId below
 * 
 * IMPORTANT: These must match your Paddle dashboard configuration
 */
export const PADDLE_PRICING_PLANS: PaddlePricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Perfect for individuals and small creators",
    price: 19,
    currency: "USD",
    interval: "month",
    credits: 50,
    paddlePriceId: process.env.NEXT_PUBLIC_PADDLE_STARTER_PRICE_ID || "pri_starter",
    features: [
      "50 content generations per month",
      "All platform support",
      "Brand voice customization",
      "Generation history",
      "Email support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description: "For professional content creators and marketers",
    price: 49,
    currency: "USD",
    interval: "month",
    credits: 200,
    paddlePriceId: process.env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID || "pri_pro",
    popular: true,
    badge: "Most Popular",
    features: [
      "200 content generations per month",
      "All platform support",
      "Advanced brand voice",
      "Unlimited history",
      "Priority support",
      "API access",
    ],
  },
  {
    id: "agency",
    name: "Agency",
    description: "For agencies and teams managing multiple brands",
    price: 149,
    currency: "USD",
    interval: "month",
    credits: 750,
    paddlePriceId: process.env.NEXT_PUBLIC_PADDLE_AGENCY_PRICE_ID || "pri_agency",
    badge: "Best Value",
    features: [
      "750 content generations per month",
      "All platform support",
      "Multiple brand profiles",
      "Team collaboration",
      "White-label options",
      "Dedicated account manager",
      "24/7 priority support",
    ],
  },
];

/**
 * Get a pricing plan by ID
 */
export function getPlanById(planId: string): PaddlePricingPlan | undefined {
  return PADDLE_PRICING_PLANS.find((plan) => plan.id === planId);
}

/**
 * Get credits for a specific plan
 */
export function getCreditsForPlan(planId: string): number {
  const plan = getPlanById(planId);
  return plan?.credits || 0;
}

/**
 * Validate Paddle configuration
 * Call this on app initialization to ensure all required env vars are set
 */
export function validatePaddleConfig(): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  // Client-side validation
  if (typeof window !== "undefined") {
    if (!PADDLE_CONFIG.clientToken) {
      errors.push("NEXT_PUBLIC_PADDLE_CLIENT_TOKEN is not set");
    }
    if (!PADDLE_CONFIG.environment) {
      errors.push("NEXT_PUBLIC_PADDLE_ENVIRONMENT is not set");
    }
  }

  // Server-side validation
  if (typeof window === "undefined") {
    if (!PADDLE_CONFIG.apiKey) {
      errors.push("PADDLE_API_KEY is not set");
    }
    if (!PADDLE_CONFIG.webhookSecret) {
      errors.push("PADDLE_WEBHOOK_SECRET is not set");
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Paddle Webhook Event Types
 * 
 * These are the events we handle from Paddle webhooks
 */
export const PADDLE_WEBHOOK_EVENTS = {
  SUBSCRIPTION_CREATED: "subscription.created",
  SUBSCRIPTION_UPDATED: "subscription.updated",
  SUBSCRIPTION_CANCELED: "subscription.canceled",
  SUBSCRIPTION_PAUSED: "subscription.paused",
  SUBSCRIPTION_RESUMED: "subscription.resumed",
  TRANSACTION_COMPLETED: "transaction.completed",
  TRANSACTION_UPDATED: "transaction.updated",
  TRANSACTION_PAYMENT_FAILED: "transaction.payment_failed",
} as const;

export type PaddleWebhookEvent = typeof PADDLE_WEBHOOK_EVENTS[keyof typeof PADDLE_WEBHOOK_EVENTS];
