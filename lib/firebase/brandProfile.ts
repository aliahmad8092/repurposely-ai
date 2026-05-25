import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./config";
import { BrandProfile } from "../types";

const COLLECTIONS = {
  BRAND_PROFILES: "brandProfiles",
};

export const saveBrandProfile = async (
  profile: Omit<BrandProfile, "createdAt" | "updatedAt">
): Promise<void> => {
  try {
    const profileRef = doc(db, COLLECTIONS.BRAND_PROFILES, profile.userId);
    
    // Check if profile exists
    const existingProfile = await getDoc(profileRef);
    
    await setDoc(profileRef, {
      ...profile,
      ...(existingProfile.exists() 
        ? { updatedAt: serverTimestamp() }
        : { createdAt: serverTimestamp(), updatedAt: serverTimestamp() }
      ),
    }, { merge: true });
  } catch (error: any) {
    throw new Error(error.message || "Failed to save brand profile");
  }
};

export const getBrandProfile = async (
  userId: string
): Promise<BrandProfile | null> => {
  try {
    const profileRef = doc(db, COLLECTIONS.BRAND_PROFILES, userId);
    const profileSnap = await getDoc(profileRef);

    if (profileSnap.exists()) {
      return {
        userId,
        ...profileSnap.data(),
      } as BrandProfile;
    }

    return null;
  } catch (error: any) {
    throw new Error(error.message || "Failed to fetch brand profile");
  }
};