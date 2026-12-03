import { createClient as createCoreClient, type SupabaseClient } from '@supabase/supabase-js';
import { createClient as createBrowserSupabaseClient } from '@/utils/supabase/client';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? '';
const supabasePublicKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
  '';

export const PORTFOLIO_STORAGE_BUCKET = 'portfolio-media';

export function isSupabaseConfigured(): boolean {
  return (
    Boolean(supabaseUrl) &&
    Boolean(supabasePublicKey) &&
    supabaseUrl.startsWith('https://') &&
    !supabaseUrl.includes('your-project-id')
  );
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) {
    return null;
  }
  if (typeof window !== 'undefined') {
    if (!cachedClient) {
      cachedClient = createBrowserSupabaseClient();
    }
    return cachedClient;
  }
  return createCoreClient(supabaseUrl, supabasePublicKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

/**
 * Uploads an image File to Supabase Storage bucket `portfolio-media`
 * and returns its public URL.
 */
export async function uploadImageToSupabase(
  file: File,
  folder: 'profile' | 'gallery'
): Promise<{ url: string | null; error: string | null }> {
  const client = getSupabaseClient();
  if (!client) {
    return { url: null, error: 'Supabase is not configured.' };
  }

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    return { url: null, error: 'صرف JPG، PNG یا WEBP تصاویر اپلوڈ کی جا سکتی ہیں۔' };
  }
  if (file.size > 5 * 1024 * 1024) {
    return { url: null, error: 'تصویر کا سائز 5MB سے کم ہونا چاہیے۔' };
  }

  const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
  const safeName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${ext}`;

  const { error: uploadError } = await client.storage
    .from(PORTFOLIO_STORAGE_BUCKET)
    .upload(safeName, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) {
    return { url: null, error: uploadError.message };
  }

  const { data } = client.storage
    .from(PORTFOLIO_STORAGE_BUCKET)
    .getPublicUrl(safeName);

  return { url: data.publicUrl, error: null };
}
