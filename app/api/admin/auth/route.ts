import { NextRequest, NextResponse } from 'next/server';
import {
  claimFirstRunAdminPassword,
  extractBearerToken,
  getLocalAuthStatus,
  issueAdminBearerToken,
  verifyAdminBearerToken,
  verifyLocalAdminPassword,
} from '@/lib/admin-auth';
import { isSupabaseConfigured } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  if (isSupabaseConfigured()) {
    return NextResponse.json({
      mode: 'supabase',
      needsSetup: false,
      envConfigured: true,
      authenticated: false,
    });
  }

  const status = getLocalAuthStatus();
  const token = extractBearerToken(req.headers.get('authorization'));
  const authenticated = verifyAdminBearerToken(token);

  return NextResponse.json({
    mode: 'local',
    needsSetup: status.needsSetup,
    envConfigured: status.envConfigured,
    authenticated,
  });
}

export async function POST(req: NextRequest) {
  if (isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Supabase Auth is active; sign in directly through Supabase Auth.' },
      { status: 400 }
    );
  }

  try {
    const body = (await req.json()) as { action?: string; password?: string };
    const action = body.action === 'setup' ? 'setup' : 'login';
    const password = typeof body.password === 'string' ? body.password : '';

    if (action === 'setup') {
      const claim = claimFirstRunAdminPassword(password);
      if (!claim.ok) {
        return NextResponse.json({ error: claim.error }, { status: 400 });
      }
      const token = issueAdminBearerToken();
      return NextResponse.json({ ok: true, token });
    }

    const status = getLocalAuthStatus();
    if (status.needsSetup) {
      return NextResponse.json(
        { error: 'پہلی مرتبہ ایڈمن پاس ورڈ مقرر کرنا ضروری ہے۔' },
        { status: 400 }
      );
    }

    if (!verifyLocalAdminPassword(password)) {
      return NextResponse.json(
        { error: 'غلط پاس ورڈ۔ براہ کرم درست پاس ورڈ درج کریں۔' },
        { status: 401 }
      );
    }

    const token = issueAdminBearerToken();
    return NextResponse.json({ ok: true, token });
  } catch {
    return NextResponse.json(
      { error: 'درخواست پروسیس کرنے میں خرابی پیش آئی۔' },
      { status: 400 }
    );
  }
}
