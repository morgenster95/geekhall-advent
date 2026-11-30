/**
 * Testovací režimy a pomocné funkce kolem nich (sdílí je kalendář i stránka s pravidly).
 *   ?nahled=HESLO / ?kontrola=HESLO  tajný odkaz, funguje i v ostré verzi (v repozitáři je jen otisk hesla)
 *   &dnes=N                          v testovacím režimu předstírá, že dnes je N. prosince
 * Na testovacím webu (větev main) fungují navíc ?kontrola a ?nahled=geekadvent bez hesla.
 */
import { PREVIEW_ENABLED, PREVIEW_KEY, PREVIEW_TOKEN_SHA256 } from './config';
import { availableDay, BASE } from './content';

export const params: URLSearchParams = (() => { try { return new URL(location.href).searchParams; } catch { return new URLSearchParams(); } })();

/** zjednodušený test bez hesla (jen testovací web a vývoj) */
export const legacyPreview = () => PREVIEW_ENABLED && (params.has('kontrola') || params.get('nahled') === PREVIEW_KEY);

export async function sha256Hex(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Tajný odkaz s heslem: vrací 'open' (okénka odemčená), 'all' (i karty otočené) nebo 'none'. */
export async function checkToken(): Promise<'none' | 'open' | 'all'> {
  if (!PREVIEW_TOKEN_SHA256 || !globalThis.crypto?.subtle) return 'none';
  const k = params.get('kontrola') || '';
  const n = params.get('nahled') || '';
  try {
    if (k && k !== PREVIEW_KEY && (await sha256Hex(k)) === PREVIEW_TOKEN_SHA256) return 'all';
    if (n && n !== PREVIEW_KEY && (await sha256Hex(n)) === PREVIEW_TOKEN_SHA256) return params.has('vse') ? 'all' : 'open';
  } catch { /* bez tajného odkazu */ }
  return 'none';
}

/** simulovaný „dnešek“ (&dnes=N) nebo null */
export const simulatedDay = (): number | null => (/^\d{1,2}$/.test(params.get('dnes') || '') ? Math.min(24, Number(params.get('dnes'))) : null);

/** Adresa pravidel. Testovací parametry se přenesou, aby testeři viděli stejný stav i v novém panelu; veřejně je adresa čistá /pravidla. */
export function rulesHref(): string {
  const keep = ['nahled', 'kontrola', 'vse', 'dnes'].filter((k) => params.has(k)).map((k) => (params.get(k) ? `${k}=${encodeURIComponent(params.get(k)!)}` : k));
  return BASE + 'pravidla' + (keep.length ? '?' + keep.join('&') : '');
}

/** Do kterého dne jsou okénka (a tedy soutěže) zveřejněná: dnešní den, v testovacím režimu simulace nebo 24. */
export function currentDay(): number {
  const sim = simulatedDay();
  return legacyPreview() ? (sim ?? 24) : availableDay();
}
