import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

/**
 * Uploads an image file to Supabase Storage if configured.
 * Otherwise, falls back gracefully to a base64 Data URL so local test uploads work seamlessly.
 */
export async function uploadImageToStorage(
  file: File,
  folder: "products" | "collections" | "portfolio" = "products"
): Promise<{ url: string; error?: string }> {
  try {
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      const ext = file.name.split(".").pop() || "jpg";
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;
      const filePath = `${folder}/${fileName}`;

      const { data, error } = await supabase.storage
        .from("ramya-media")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: true,
        });

      if (!error && data) {
        const { data: publicData } = supabase.storage
          .from("ramya-media")
          .getPublicUrl(filePath);
        return { url: publicData.publicUrl };
      }
      console.warn("Supabase storage upload fallback:", error?.message);
    }

    // Graceful offline/local fallback using FileReader
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve({ url: reader.result as string });
      };
      reader.onerror = () => {
        resolve({ url: "", error: "Could not read image file." });
      };
      reader.readAsDataURL(file);
    });
  } catch (err: any) {
    return { url: "", error: err?.message || "Upload failed" };
  }
}
