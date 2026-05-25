import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./config";
import { UserProfile } from "../types/user";

const COLLECTIONS = {
  USER_PROFILES: "userProfiles",
};

// Generate a consistent color based on name
function generateAvatarColor(name: string): string {
  const colors = [
    "from-blue-500 to-indigo-600",
    "from-purple-500 to-pink-600",
    "from-green-500 to-teal-600",
    "from-orange-500 to-red-600",
    "from-cyan-500 to-blue-600",
    "from-pink-500 to-rose-600",
    "from-indigo-500 to-purple-600",
    "from-teal-500 to-green-600",
  ];
  
  const charCode = name.charCodeAt(0) + name.charCodeAt(name.length - 1);
  return colors[charCode % colors.length];
}

export const createUserProfile = async (
  userId: string,
  email: string,
  fullName: string,
  username: string
): Promise<void> => {
  try {
    const profileRef = doc(db, COLLECTIONS.USER_PROFILES, userId);
    
    await setDoc(profileRef, {
      userId,
      email,
      fullName,
      username,
      avatarColor: generateAvatarColor(fullName),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error: any) {
    throw new Error(error.message || "Failed to create user profile");
  }
};

export const getUserProfile = async (
  userId: string
): Promise<UserProfile | null> => {
  try {
    const profileRef = doc(db, COLLECTIONS.USER_PROFILES, userId);
    const profileSnap = await getDoc(profileRef);

    if (profileSnap.exists()) {
      return {
        userId,
        ...profileSnap.data(),
      } as UserProfile;
    }

    return null;
  } catch (error: any) {
    throw new Error(error.message || "Failed to fetch user profile");
  }
};

export const updateUserProfile = async (
  userId: string,
  updates: Partial<Omit<UserProfile, "userId" | "email" | "createdAt">>
): Promise<void> => {
  try {
    const profileRef = doc(db, COLLECTIONS.USER_PROFILES, userId);
    
    await setDoc(profileRef, {
      ...updates,
      updatedAt: serverTimestamp(),
    }, { merge: true });
  } catch (error: any) {
    throw new Error(error.message || "Failed to update user profile");
  }
};
