import crypto from 'node:crypto';

interface ClaimedAdminCredential {
  salt: string;
  hashHex: string;
  claimedAt: number;
}

declare global {
  var __hajiAdminClaimedCredential: ClaimedAdminCredential | undefined;
  var __hajiAdminSessionSecret: string | undefined;
}

function getSessionSecret(): string {
  const fromEnv = process.env.ADMIN_SESSION_SECRET?.trim();
  if (fromEnv && fromEnv.length >= 16) {
    return fromEnv;
  }
  if (!globalThis.__hajiAdminSessionSecret) {
    globalThis.__hajiAdminSessionSecret = crypto.randomBytes(32).toString('hex');
  }
  return globalThis.__hajiAdminSessionSecret;
}

function getConfiguredEnvPasscode(): string | null {
  const raw = process.env.ADMIN_PASSCODE?.trim();
  return raw && raw.length > 0 ? raw : null;
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function safeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export function getLocalAuthStatus(): {
  envConfigured: boolean;
  needsSetup: boolean;
} {
  const envPass = getConfiguredEnvPasscode();
  if (envPass) {
    return { envConfigured: true, needsSetup: false };
  }
  return {
    envConfigured: false,
    needsSetup: !globalThis.__hajiAdminClaimedCredential,
  };
}

/**
 * Atomically claims the one-time first-run admin password when ADMIN_PASSCODE
 * is not configured in the environment. Locks immediately once claimed.
 */
export function claimFirstRunAdminPassword(password: string): {
  ok: boolean;
  error?: string;
} {
  if (getConfiguredEnvPasscode()) {
    return {
      ok: false,
      error: 'ایڈمن پاس ورڈ پہلے سے ماحول (Environment) میں مقرر ہے۔',
    };
  }
  if (globalThis.__hajiAdminClaimedCredential) {
    return {
      ok: false,
      error: 'ایڈمن پاس ورڈ پہلے سے سیٹ ہو چکا ہے۔ براہ کرم لاگ ان کریں۔',
    };
  }
  if (typeof password !== 'string' || password.trim().length < 6) {
    return {
      ok: false,
      error: 'پاس ورڈ کم از کم 6 حروف پر مشتمل ہونا چاہیے۔',
    };
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const hashHex = hashPassword(password, salt);
  globalThis.__hajiAdminClaimedCredential = {
    salt,
    hashHex,
    claimedAt: Date.now(),
  };

  return { ok: true };
}

export function verifyLocalAdminPassword(password: string): boolean {
  if (typeof password !== 'string' || !password) {
    return false;
  }

  const envPass = getConfiguredEnvPasscode();
  if (envPass) {
    return safeEqualStrings(password, envPass);
  }

  const claimed = globalThis.__hajiAdminClaimedCredential;
  if (!claimed) {
    return false;
  }

  const candidateHash = hashPassword(password, claimed.salt);
  return safeEqualStrings(candidateHash, claimed.hashHex);
}

const TOKEN_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours

export function issueAdminBearerToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: 'admin',
      iat: Date.now(),
      exp: Date.now() + TOKEN_TTL_MS,
      nonce: crypto.randomBytes(12).toString('hex'),
    })
  ).toString('base64url');

  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');

  return `${payload}.${sig}`;
}

export function verifyAdminBearerToken(token: string | null | undefined): boolean {
  if (!token || typeof token !== 'string') {
    return false;
  }

  const parts = token.split('.');
  if (parts.length !== 2) {
    return false;
  }
  const [payloadB64, providedSig] = parts;
  if (!payloadB64 || !providedSig) {
    return false;
  }

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payloadB64)
    .digest('base64url');

  if (!safeEqualStrings(providedSig, expectedSig)) {
    return false;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as { sub?: string; exp?: number };
    if (parsed.sub !== 'admin' || typeof parsed.exp !== 'number') {
      return false;
    }
    return Date.now() < parsed.exp;
  } catch {
    return false;
  }
}

export function extractBearerToken(authHeader: string | null): string | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.slice(7).trim() || null;
}
