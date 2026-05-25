import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  serverTimestamp,
  increment,
} from "firebase/firestore";
import { db } from "./config";
import { UserSubscription } from "../types";

const COLLECTIONS = {
  SUBSCRIPTIONS: "subscriptions",
};

/**
 * Create a new user subscription with trial credits
 * New users start with 5 free trial credits
 */
export const createUserSubscription = async (
  userId: string
): Promise<void> => {
  try {
    const subscriptionRef = doc(db, COLLECTIONS.SUBSCRIPTIONS, userId);
    
    // Check if subscription already exists
    const existingSubscription = await getDoc(subscriptionRef);
    
    if (!existingSubscription.exists()) {
      await setDoc(subscriptionRef, {
        userId,
        plan: "starter", // Default to starter (will be changed upon first payment)
        credits: 2, // Free trial credits (2 generations)
        maxCredits: 2,
        subscriptionStatus: "trialing",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error: any) {
    throw new Error(error.message || "Failed to create subscription");
  }
};

/**
 * Get user subscription from Firestore
 * Creates a trial subscription if one doesn't exist
 */
export const getUserSubscription = async (
  userId: string
): Promise<UserSubscription | null> => {
  try {
    const subscriptionRef = doc(db, COLLECTIONS.SUBSCRIPTIONS, userId);
    const subscriptionSnap = await getDoc(subscriptionRef);

    if (subscriptionSnap.exists()) {
      return {
        userId,
        ...subscriptionSnap.data(),
      } as UserSubscription;
    }

    // Create trial subscription if doesn't exist
    await createUserSubscription(userId);
    return await getUserSubscription(userId);
  } catch (error: any) {
    throw new Error(error.message || "Failed to fetch subscription");
  }
};

/**
 * Update subscription plan (called by Paddle webhook)
 * This should only be called from server-side code
 */
export const updateSubscriptionPlan = async (
  userId: string,
  plan: "starter" | "pro" | "agency",
  paddleCustomerId?: string,
  paddleSubscriptionId?: string
): Promise<void> => {
  try {
    const subscriptionRef = doc(db, COLLECTIONS.SUBSCRIPTIONS, userId);

    await updateDoc(subscriptionRef, {
      plan,
      ...(paddleCustomerId && { paddleCustomerId }),
      ...(paddleSubscriptionId && { paddleSubscriptionId }),
      subscriptionStatus: "active",
      updatedAt: serverTimestamp(),
    });
  } catch (error: any) {
    throw new Error(error.message || "Failed to update subscription");
  }
};

export const deductCredit = async (userId: string): Promise<boolean> => {
  try {
    const subscriptionRef = doc(db, COLLECTIONS.SUBSCRIPTIONS, userId);
    const subscriptionSnap = await getDoc(subscriptionRef);

    if (!subscriptionSnap.exists()) {
      throw new Error("Subscription not found");
    }

    const subscription = subscriptionSnap.data() as UserSubscription;

    if (subscription.credits <= 0) {
      return false; // No credits available
    }

    // Deduct credit atomically
    await updateDoc(subscriptionRef, {
      credits: increment(-1),
      updatedAt: serverTimestamp(),
    });

    return true;
  } catch (error: any) {
    throw new Error(error.message || "Failed to deduct credit");
  }
};

export const resetMonthlyCredits = async (userId: string): Promise<void> => {
  try {
    const subscriptionRef = doc(db, COLLECTIONS.SUBSCRIPTIONS, userId);
    const subscriptionSnap = await getDoc(subscriptionRef);

    if (!subscriptionSnap.exists()) {
      throw new Error("Subscription not found");
    }

    const subscription = subscriptionSnap.data() as UserSubscription;

    await updateDoc(subscriptionRef, {
      credits: subscription.maxCredits,
      updatedAt: serverTimestamp(),
    });
  } catch (error: any) {
    throw new Error(error.message || "Failed to reset credits");
  }
};