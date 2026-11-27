import { NextRequest, NextResponse } from 'next/server';
import { extractBearerToken, verifyAdminBearerToken } from '@/lib/admin-auth';
import { getPortfolioData } from '@/lib/data-service';
import {
  addLocalMedia,
  addLocalProject,
  deleteLocalMedia,
  deleteLocalProject,
  updateLocalProfile,
  updateLocalProject,
} from '@/lib/local-store';
import {
  validateMediaInput,
  validateProfileInput,
  validateProjectInput,
} from '@/lib/portfolio-utils';
import { isSupabaseConfigured } from '@/lib/supabase';

function requireLocalAdminAuth(req: NextRequest): NextResponse | null {
  if (isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Use authenticated Supabase client writes when Supabase is configured.' },
      { status: 400 }
    );
  }

  const token = extractBearerToken(req.headers.get('authorization'));
  if (!verifyAdminBearerToken(token)) {
    return NextResponse.json(
      { error: 'اجازت درکار ہے۔ براہ کرم ایڈمن پینل میں لاگ ان کریں۔' },
      { status: 401 }
    );
  }
  return null;
}

export async function GET() {
  const data = await getPortfolioData();
  return NextResponse.json(data, {
    headers: { 'Cache-Control': 'no-store' },
  });
}

export async function PUT(req: NextRequest) {
  const authError = requireLocalAdminAuth(req);
  if (authError) return authError;

  try {
    const body = await req.json();
    const validation = validateProfileInput(body);
    if (!validation.ok || !validation.data) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const updated = updateLocalProfile(validation.data);
    return NextResponse.json({ ok: true, profile: updated });
  } catch {
    return NextResponse.json({ error: 'پروفائل محفوظ کرنے میں ناکامی۔' }, { status: 400 });
  }
}

export async function POST(req: NextRequest) {
  const authError = requireLocalAdminAuth(req);
  if (authError) return authError;

  try {
    const body = (await req.json()) as { entity?: string; payload?: Record<string, unknown> };
    if (body.entity === 'project') {
      const validation = validateProjectInput(body.payload ?? {});
      if (!validation.ok || !validation.data) {
        return NextResponse.json({ error: validation.error }, { status: 400 });
      }
      const created = addLocalProject(validation.data);
      return NextResponse.json({ ok: true, project: created }, { status: 201 });
    }

    if (body.entity === 'media') {
      const validation = validateMediaInput(body.payload ?? {});
      if (!validation.ok || !validation.data) {
        return NextResponse.json({ error: validation.error }, { status: 400 });
      }
      const created = addLocalMedia(validation.data);
      return NextResponse.json({ ok: true, media: created }, { status: 201 });
    }

    return NextResponse.json({ error: 'غیر متوقع درخواست۔' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'نیا ریکارڈ شامل کرنے میں خرابی۔' }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  const authError = requireLocalAdminAuth(req);
  if (authError) return authError;

  try {
    const body = (await req.json()) as {
      entity?: string;
      id?: string;
      payload?: Record<string, unknown>;
    };

    if (body.entity === 'project' && typeof body.id === 'string' && body.id.trim()) {
      const validation = validateProjectInput(body.payload ?? {});
      if (!validation.ok || !validation.data) {
        return NextResponse.json({ error: validation.error }, { status: 400 });
      }
      const updated = updateLocalProject(body.id, validation.data);
      if (!updated) {
        return NextResponse.json({ error: 'منصوبہ نہیں ملا۔' }, { status: 404 });
      }
      return NextResponse.json({ ok: true, project: updated });
    }

    return NextResponse.json({ error: 'اپ ڈیٹ درخواست درست نہیں ہے۔' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'ریکارڈ اپ ڈیٹ کرنے میں خرابی۔' }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const authError = requireLocalAdminAuth(req);
  if (authError) return authError;

  const { searchParams } = new URL(req.url);
  const entity = searchParams.get('entity');
  const id = searchParams.get('id');

  if (!id || !entity) {
    return NextResponse.json({ error: 'شناختی نمبر (ID) درکار ہے۔' }, { status: 400 });
  }

  if (entity === 'project') {
    const removed = deleteLocalProject(id);
    if (!removed) {
      return NextResponse.json({ error: 'منصوبہ موجود نہیں ہے۔' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  }

  if (entity === 'media') {
    const removed = deleteLocalMedia(id);
    if (!removed) {
      return NextResponse.json({ error: 'میڈیا آئٹم موجود نہیں ہے۔' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: 'غلط درخواست۔' }, { status: 400 });
}
