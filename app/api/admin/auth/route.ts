import { NextRequest, NextResponse } from 'next/server';
import {
  claimFirstRunAdminCredentials,
  extractBearerToken,
  getLocalAuthStatus,
  issueAdminBearerToken,
  verifyAdminBearerToken,
  verifyLocalAdminCredentials,
} from '@/lib/admin-auth';
import { isSupabaseConfigured } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  const status = getLocalAuthStatus();
  const token = extractBearerToken(req.headers.get('authorization'));
  const authenticated = verifyAdminBearerToken(token);

  return NextResponse.json(
    {
      supabaseAvailable: isSupabaseConfigured(),
      needsSetup: status.needsSetup,
      envConfigured: status.envConfigured,
      usernameRequired: status.usernameRequired,
      authenticated,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      action?: string;
      username?: string;
      password?: string;
    };
    const action = body.action === 'setup' ? 'setup' : 'login';
    const username = typeof body.username === 'string' ? body.username : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (action === 'setup') {
      const claim = claimFirstRunAdminCredentials(username, password);
      if (!claim.ok) {
        return NextResponse.json({ error: claim.error }, { status: 400 });
      }
      const token = issueAdminBearerToken();
      return NextResponse.json({ ok: true, token });
    }

    const status = getLocalAuthStatus();
    if (status.needsSetup) {
      return NextResponse.json(
        { error: 'پہلی مرتبہ ایڈمن یوزر نیم اور پاس کوڈ مقرر کرنا ضروری ہے۔' },
        { status: 400 }
      );
    }

    if (!verifyLocalAdminCredentials(username, password)) {
      return NextResponse.json(
        { error: 'غلط یوزر نیم یا پاس کوڈ۔ براہ کرم درست اسناد درج کریں۔' },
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
