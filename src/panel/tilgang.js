// Felles innlogging for superadmin.html og admin.html.
//
// Leon logger inn med Google. Eierne logger inn med en kode som Firebase sjekker:
// koden er passordet til en konto som bare finnes for denne restauranten, og
// restaurant_access/{id} i Firestore peker på kontoen. Bare den kontoen kan endre menyen.
// Selve koden lagres aldri. Glemmer eieren den, lager superadmin en ny.

/** Samme liste som isShopAdmin() i firestore.rules og ADMIN_UIDS i NfcReview. */
export const ADMIN_UIDS = ['9t6J2r8E3mhW3SaX5v4hP0PD71C2', 'MW6Ssb83uwPlFfFHHD8Vu1Y6hRe2'];
export const isAdmin = (user) => !!user && ADMIN_UIDS.includes(user.uid);

// Uten 0/O og 1/I/L, som er lette å forveksle
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
export const CODE_LENGTH = 8;

export function createCode() {
  let code = '';
  while (code.length < CODE_LENGTH) {
    const [byte] = crypto.getRandomValues(new Uint8Array(1));
    if (byte < 248) code += ALPHABET[byte % ALPHABET.length]; // 248 = 8 * 31, så alle tegn er like sannsynlige
  }
  return formatCode(code);
}

export const normalizeCode = (raw) => String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
export const formatCode = (raw) => normalizeCode(raw).replace(/(.{4})(?=.)/g, '$1-');

/** Kontonavn og passord hos Firebase for en kode. Adressen brukes aldri til e-post. */
export async function credentialsFor(restaurantId, rawCode) {
  const code = normalizeCode(rawCode);
  const bytes = new TextEncoder().encode(`${restaurantId}:${code}`);
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const name = [...hash.slice(0, 20)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return { email: `m${name}@smaksync.aabakstudio.com`, password: code };
}

export function loginError(err) {
  switch (err?.code) {
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Koden stemmer ikke. Sjekk at du har skrevet den riktig.';
    case 'auth/too-many-requests':
      return 'For mange forsøk. Vent noen minutter og prøv igjen.';
    case 'auth/network-request-failed':
      return 'Ingen nettforbindelse. Prøv igjen når du er på nett.';
    case 'auth/operation-not-allowed':
      return 'Innlogging med kode er ikke skrudd på i Firebase (Authentication, Sign-in method, Email/Password).';
    case 'auth/popup-blocked':
      return 'Nettleseren stoppet innloggingsvinduet. Tillat vinduer fra aabakstudio.com og prøv igjen.';
    default:
      return 'Innloggingen virket ikke. Prøv igjen.';
  }
}

export function saveError(err) {
  if (err?.code === 'permission-denied') return 'Du har ikke tilgang til å endre denne menyen. Logg ut og inn igjen med koden.';
  return err?.message || 'Ukjent feil';
}

export const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** Tekst som trygt kan stå som argument i en onclick="...". Tar med anførselstegnene selv. */
export const jsArg = (value) => escapeHtml(JSON.stringify(String(value ?? '')));
