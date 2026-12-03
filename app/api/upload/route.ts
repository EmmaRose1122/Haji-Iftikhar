import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import { extractBearerToken, verifyAdminBearerToken } from '@/lib/admin-auth';
import { PORTFOLIO_STORAGE_BUCKET } from '@/lib/supabase';
import { createAdminSupabaseClient } from '@/utils/supabase/admin';

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

export async function POST(req: NextRequest) {
  const token = extractBearerToken(req.headers.get('authorization'));
  if (!verifyAdminBearerToken(token)) {
    return NextResponse.json(
      { error: 'تصویر اپلوڈ کرنے کے لیے ایڈمن لاگ ان ضروری ہے۔' },
      { status: 401 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'براہ کرم ایک تصویر منتخب کریں۔' }, { status: 400 });
    }

    const ext = ALLOWED_MIME_TO_EXT[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: 'صرف JPG، PNG یا WEBP تصاویر اپلوڈ کی جا سکتی ہیں۔' },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { error: 'تصویر کا سائز 5MB سے کم ہونا چاہیے۔' },
        { status: 400 }
      );
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    const safeFileName = `media-${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;

    const adminSupabase = createAdminSupabaseClient();
    if (adminSupabase) {
      const storagePath = `uploads/${safeFileName}`;
      const { error: uploadError } = await adminSupabase.storage
        .from(PORTFOLIO_STORAGE_BUCKET)
        .upload(storagePath, bytes, {
          cacheControl: '3600',
          upsert: false,
          contentType: file.type,
        });

      if (!uploadError) {
        const { data } = adminSupabase.storage
          .from(PORTFOLIO_STORAGE_BUCKET)
          .getPublicUrl(storagePath);
        return NextResponse.json({ ok: true, url: data.publicUrl });
      }
    }

    const uploadsDir = path.resolve(process.cwd(), 'public', 'uploads');
    await fs.mkdir(uploadsDir, { recursive: true });

    const destinationPath = path.resolve(uploadsDir, safeFileName);

    // Enforce strict directory confinement
    if (!destinationPath.startsWith(uploadsDir + path.sep)) {
      return NextResponse.json({ error: 'غیر محفوظ فائل پاتھ۔' }, { status: 400 });
    }

    await fs.writeFile(destinationPath, bytes);

    return NextResponse.json({
      ok: true,
      url: `/uploads/${safeFileName}`,
    });
  } catch {
    return NextResponse.json(
      { error: 'تصویر محفوظ کرنے میں تکنیکی مسئلہ پیش آیا۔' },
      { status: 500 }
    );
  }
}
