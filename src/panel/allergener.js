// Mellom allergenteksten i Firestore («Gluten (hvete), Melk») og knappene i panelet.
// Gluten og nøtter skal ha med hvilken type det er, så de to har egne undervalg.

export const NONE = 'Ingen kjente allergener';

export const ALLERGENS = [
  { value: 'Gluten', kinds: ['hvete', 'rug', 'bygg', 'havre', 'spelt'], ask: 'Hvilket korn?' },
  { value: 'Melk' },
  { value: 'Egg' },
  { value: 'Fisk' },
  { value: 'Skalldyr' },
  { value: 'Bløtdyr' },
  { value: 'Nøtter', kinds: ['mandel', 'hasselnøtt', 'valnøtt', 'cashewnøtt', 'pekannøtt', 'paranøtt', 'pistasjnøtt', 'macadamianøtt'], ask: 'Hvilke nøtter?' },
  { value: 'Peanøtter' },
  { value: 'Soya' },
  { value: 'Selleri' },
  { value: 'Sennep' },
  { value: 'Sesamfrø', label: 'Sesam', also: ['sesam'] },
  { value: 'Sulfitt', also: ['sulfitter'] },
  { value: 'Lupin' }
];

/** Map fra allergen til en liste med typer. Ukjente ord beholdes, så ingen opplysning forsvinner. */
export function parseAllergens(text) {
  const chosen = new Map();
  // Komma inne i parentes hører til typen
  for (const part of String(text || '').split(/,(?![^(]*\))/)) {
    const raw = part.trim().replace(/\.$/, '');
    if (!raw) continue;
    const [, base, inner] = raw.match(/^([^(]*?)\s*(?:\(([^)]*)\))?$/) || [null, raw];
    const known = ALLERGENS.find((a) => [a.value.toLowerCase(), ...(a.also || [])].includes(base.toLowerCase()));
    if (known) chosen.set(known.value, (inner || '').split(',').map((k) => k.trim()).filter(Boolean));
    else chosen.set(base.toLowerCase() === NONE.toLowerCase() ? NONE : raw, []);
  }
  return chosen;
}

export function formatAllergens(chosen) {
  const order = ALLERGENS.map((a) => a.value);
  const rank = (name) => (order.includes(name) ? order.indexOf(name) : order.length);
  return [...chosen]
    .sort(([a], [b]) => rank(a) - rank(b))
    .map(([name, kinds]) => (kinds.length ? `${name} (${kinds.join(', ')})` : name))
    .join(', ');
}
