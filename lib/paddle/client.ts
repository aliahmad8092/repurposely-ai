/**
 * Paddle Client Utility
 * 
 * This file provides helper functions for interacting with Paddle Checkout
 * on the client side using @paddle/paddle-js
 */

import { initializePaddle, Paddle } from "@paddle/paddle-js";
import { PADDLE_CONFIG } from "@/lib/config/paddle";

let paddleInstance: Paddle | null = null;

/**
 * Initialize Paddle
 * 
 * Loads Paddle.js and initializes it with your client token.
 * This should be called once when the app loads.
 * 
 * @returns Promise<Paddle | null>
 */
export async function initPaddle(): Promise<Paddle | null> {
  if (paddleInstance) {
    return paddleInstance;
  }

  try {
    if (!PADDLE_CONFIG.clientToken) {
      console.error("Paddle client token not configured");
      return null;
    }

    paddleInstance = await initializePaddle({
      environment: PADDLE_CONFIG.environment,
      token: PADDLE_CONFIG.clientToken,
      eventCallback: (data) => {
        // Log checkout events for debugging
        if (PADDLE_CONFIG.features.testMode) {
          console.log("Paddle event:", data);
        }
      },
    });

    console.log("✅ Paddle initialized successfully");
    return paddleInstance;
  } catch (error) {
    console.error("Failed to initialize Paddle:", error);
    return null;
  }
}

/**
 * Get Paddle instance
 * 
 * Returns the initialized Paddle instance or null if not initialized
 */
export function getPaddle(): Paddle | null {
  return paddleInstance;
}

/**
 * Open Paddle Checkout
 * 
 * Opens the Paddle checkout overlay for a specific price
 * 
 * @param priceId - The Paddle price ID to checkout
 * @param userId - The user ID to associate with the subscription
 * @param userEmail - The user's email address
 * @param onSuccess - Callback when checkout succeeds
 * @param onError - Callback when checkout fails
 */
export async function openPaddleCheckout(params: {
  priceId: string;
  userId: string;
  userEmail: string;
  onSuccess?: () => void;
  onError?: (error: any) => void;
}) {
  try {
    const paddle = await initPaddle();

    if (!paddle) {
      throw new Error("Paddle not initialized");
    }

    // Open checkout with custom data
    paddle.Checkout.open({
      items: [
        {
          priceId: params.priceId,
          quantity: 1,
        },
      ],
      customer: {
        email: params.userEmail,
      },
      customData: {
        userId: params.userId,
      },
      settings: {
        displayMode: "overlay",
        theme: "light",
        locale: "en",
        successUrl: `${window.location.origin}/dashboard/account?success=true`,
        frameTarget: "paddle-checkout",
        frameInitialHeight: 450,
        frameStyle: "width: 100%; min-width: 312px; background-color: transparent; border: none;",
      },
    });

    // Handle success callback
    if (params.onSuccess) {
      params.onSuccess();
    }
  } catch (error) {
    console.error("Failed to open Paddle checkout:", error);
    
    if (params.onError) {
      params.onError(error);
    }
  }
}

/**
 * Close Paddle Checkout
 * 
 * Programmatically closes the checkout overlay
 */
export function closePaddleCheckout() {
  const paddle = getPaddle();
  
  if (paddle) {
    paddle.Checkout.close();
  }
}

/**
 * Update Paddle Settings
 * 
 * Update Paddle configuration after initialization
 */
export function updatePaddleSettings(settings: {
  theme?: "light" | "dark";
  locale?: string;
}) {
  const paddle = getPaddle();
  
  if (paddle && settings.theme) {
    paddle.Update({
      settings: {
        theme: settings.theme,
      },
    });
  }
}

/**
 * Paddle Checkout Event Types
 */
export const PADDLE_CHECKOUT_EVENTS = {
  CHECKOUT_COMPLETED: "checkout.completed",
  CHECKOUT_CUSTOMER_CREATED: "checkout.customer.created",
  CHECKOUT_LOADED: "checkout.loaded",
  CHECKOUT_ERROR: "checkout.error",
  CHECKOUT_CLOSED: "checkout.closed",
} as const;
