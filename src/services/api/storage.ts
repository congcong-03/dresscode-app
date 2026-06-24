import { supabase } from '../supabase';

const BUCKET_NAME = 'clothing-images';

export async function uploadImage(uri: string, userId: string): Promise<string> {
  const response = await fetch(uri);
  const blob = await response.blob();

  const ext = uri.split('.').pop()?.split('?')[0] ?? 'jpg';
  const filename = `${userId}/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filename, blob, {
      contentType: `image/${ext === 'png' ? 'png' : 'jpeg'}`,
      upsert: false,
    });

  if (error) throw error;

  const { data: urlData } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(filename);

  return urlData.publicUrl;
}

export async function deleteImage(url: string): Promise<void> {
  // Extract path from the public URL
  const urlObj = new URL(url);
  const pathParts = urlObj.pathname.split('/');
  const bucketIndex = pathParts.indexOf(BUCKET_NAME);
  if (bucketIndex === -1) return;

  const path = pathParts.slice(bucketIndex + 1).join('/');
  const { error } = await supabase.storage.from(BUCKET_NAME).remove([path]);
  if (error) {
    console.warn('Failed to delete image:', error.message);
  }
}
