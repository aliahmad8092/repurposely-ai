import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  Timestamp,
  DocumentData,
} from "firebase/firestore";
import { db } from "./config";

export interface ContentGeneration {
  id?: string;
  userId: string;
  originalContent: string;
  platforms: string[];
  generatedContent: {
    platform: string;
    content: string;
  }[];
  createdAt: Timestamp | Date;
}

const COLLECTIONS = {
  GENERATIONS: "generations",
};

export const saveGeneration = async (
  generation: Omit<ContentGeneration, "id" | "createdAt">
): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.GENERATIONS), {
      ...generation,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error: any) {
    throw new Error(error.message || "Failed to save generation");
  }
};

export const getUserGenerations = async (
  userId: string
): Promise<ContentGeneration[]> => {
  try {
    const q = query(
      collection(db, COLLECTIONS.GENERATIONS),
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );

    const querySnapshot = await getDocs(q);
    const generations: ContentGeneration[] = [];

    querySnapshot.forEach((doc) => {
      generations.push({
        id: doc.id,
        ...doc.data(),
      } as ContentGeneration);
    });

    return generations;
  } catch (error: any) {
    throw new Error(error.message || "Failed to fetch generations");
  }
};
