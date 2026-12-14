const encoder = new TextEncoder();
const cookieName = 'saw_research_session';
const maxAge = 60 * 60 * 8;

function base64url(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

function decodeBase64url(value) {
  const normalized = value.replaceAll('-', '+').replaceAll('_', '/');
  const binary = atob(normalized + '='.repeat((4 - normalized.length % 4) % 4));
  return Uint8Array.from(binary, char => char.charCodeAt(0));
}

async function signature(value, secret) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return base64url(new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(value))));
}

function equal(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let difference = 0;
  for (let i = 0; i < a.length; i += 1) difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return difference === 0;
}

export function configured(env) {
  return typeof env.RESEARCH_PASSWORD === 'string' && env.RESEARCH_PASSWORD.length > 0
    && typeof env.RESEARCH_SESSION_SECRET === 'string' && env.RESEARCH_SESSION_SECRET.length >= 32;
}

export async function passwordMatches(candidate, expected) {
  if (typeof candidate !== 'string' || candidate.length > 256) return false;
  const a = await crypto.subtle.digest('SHA-256', encoder.encode(candidate));
  const b = await crypto.subtle.digest('SHA-256', encoder.encode(expected));
  return equal(base64url(new Uint8Array(a)), base64url(new Uint8Array(b)));
}

export async function createSession(env) {
  const payload = base64url(encoder.encode(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + maxAge })));
  return `${payload}.${await signature(payload, env.RESEARCH_SESSION_SECRET)}`;
}

export async function hasSession(request, env) {
  if (!configured(env)) return false;
  const cookieHeader = request.headers.get('cookie') || '';
  const raw = cookieHeader.split(';').map(value => value.trim()).find(value => value.startsWith(`${cookieName}=`))?.slice(cookieName.length + 1);
  if (!raw) return false;
  const [payload, receivedSignature, extra] = raw.split('.');
  if (!payload || !receivedSignature || extra) return false;
  if (!equal(receivedSignature, await signature(payload, env.RESEARCH_SESSION_SECRET))) return false;
  try {
    const decoded = new TextDecoder().decode(decodeBase64url(payload));
    return JSON.parse(decoded).exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export function sessionCookie(token) {
  return `${cookieName}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
}

export function clearSessionCookie() {
  return `${cookieName}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
}

export function jsonResponse(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });
}
