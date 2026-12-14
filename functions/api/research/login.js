import { configured, createSession, jsonResponse, passwordMatches, sessionCookie } from '../../_utils/research-auth.js';

export async function onRequestPost({ request, env }) {
  if (!configured(env)) return jsonResponse({ error: 'Passwortschutz ist noch nicht konfiguriert.' }, 503);
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Ungueltige Anfrage.' }, 400);
  }
  if (!await passwordMatches(body?.password, env.RESEARCH_PASSWORD)) {
    return jsonResponse({ error: 'Das Passwort stimmt nicht.' }, 401);
  }
  const token = await createSession(env);
  return jsonResponse({ ok: true }, 200, { 'set-cookie': sessionCookie(token) });
}
