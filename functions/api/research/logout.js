import { clearSessionCookie, jsonResponse } from '../../_utils/research-auth.js';

export async function onRequestPost() {
  return jsonResponse({ ok: true }, 200, { 'set-cookie': clearSessionCookie() });
}
