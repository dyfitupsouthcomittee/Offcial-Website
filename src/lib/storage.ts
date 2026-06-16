import { supabase } from './supabase';

/**
 * Uploads a file to Supabase storage and returns the public URL.
 * Requires a bucket named 'dyfi-media' to be configured.
 */
export async function uploadImage(file: File): Promise<{ url: string | null; error?: string }> {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
    const filePath = `uploads/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('dyfi-media')
      .upload(filePath, file);

    if (uploadError) {
      return { url: null, error: uploadError.message };
    }

    const { data } = supabase.storage
      .from('dyfi-media')
      .getPublicUrl(filePath);

    return { url: data.publicUrl };
  } catch (err) {
    return { url: null, error: err instanceof Error ? err.message : 'Unknown error' };
  }
}
