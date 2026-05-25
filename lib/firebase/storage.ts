import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { app } from "./config";

// Initialize Firebase Storage
const storage = getStorage(app);

/**
 * Upload image to Firebase Storage from URL
 */
export async function uploadImageFromUrl(
  imageUrl: string,
  userId: string,
  platform: string,
  generationId?: string
): Promise<string> {
  try {
    console.log(`📤 Uploading ${platform} image to Firebase Storage...`);

    // Fetch the image from DALL-E URL
    const response = await fetch(imageUrl);
    const blob = await response.blob();

    // Create a unique filename
    const timestamp = Date.now();
    const filename = generationId 
      ? `${userId}/${generationId}/${platform}_${timestamp}.png`
      : `${userId}/${platform}_${timestamp}.png`;

    // Upload to Firebase Storage
    const storageRef = ref(storage, `generated-images/${filename}`);
    await uploadBytes(storageRef, blob);

    // Get the download URL
    const downloadURL = await getDownloadURL(storageRef);

    console.log(`✅ Image uploaded successfully`);
    return downloadURL;
  } catch (error: any) {
    console.error("❌ Image upload error:", error);
    throw new Error(error.message || "Failed to upload image");
  }
}

/**
 * Upload multiple images to Firebase Storage
 */
export async function uploadMultipleImages(
  images: Record<string, { url: string }>,
  userId: string,
  generationId?: string
): Promise<Record<string, string>> {
  const uploadedUrls: Record<string, string> = {};

  for (const [platform, image] of Object.entries(images)) {
    try {
      const downloadURL = await uploadImageFromUrl(
        image.url,
        userId,
        platform,
        generationId
      );
      uploadedUrls[platform] = downloadURL;
    } catch (error: any) {
      console.error(`Failed to upload ${platform} image:`, error.message);
      // Store the original DALL-E URL as fallback
      uploadedUrls[platform] = image.url;
    }
  }

  return uploadedUrls;
}
