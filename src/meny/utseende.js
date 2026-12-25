// Alle valgene for utseende i gjestemenyen. Brukes av meny.html og av panelet til eieren,
// så en ny farge eller skrift legges bare til her (og i skriftlenken i meny.html og admin.html).
//
// Lagres i feltene som allerede fantes i Firestore:
//   accent_color  farge            'emerald'
//   font_family   skrift           'playfair'
//   theme_mode    resten som ord   'krem midtstilt store stor'  (bakgrunn, oppsett, bilder, tekst)
// Eldre menyer har bare ett ord i theme_mode ('dark', 'light' eller 'auto') og ser ut som før.

const color = (bak, tekst, svak, strek, sterk, kort) => ({ bak, tekst, svak, strek, sterk, kort });

/** Den opprinnelige mørke bakgrunnen får et svakt preg av fargen som er valgt. */
const TINTED_DARK = {
  slate: color('#202326', '#f3f1ea', '#bbbfc3', '#363a3e', '#5a6066', '#2a2e32'),
  emerald: color('#1d2a24', '#f3f1ea', '#b9c2ba', '#34433b', '#53645a', '#26352e'),
  gold: color('#2a2419', '#f3f1ea', '#c8c0b1', '#423a2b', '#675c48', '#352e21'),
  rose: color('#2d1d22', '#f3f1ea', '#cbbcc0', '#463238', '#6d5159', '#38262c'),
  orange: color('#2c2019', '#f3f1ea', '#cabdb4', '#45352b', '#6c5647', '#372921'),
  blue: color('#1a2432', '#f3f1ea', '#b7c0cc', '#303d4e', '#50617a', '#232f40')
};
const LIGHT = color('#fafaf8', '#1f2225', '#565c62', '#e4e4df', '#c4c5bf', '#ffffff');

export const BACKGROUNDS = [
  { id: 'dark', name: 'Mørk' },
  { id: 'natt', name: 'Svart', colors: color('#111213', '#f5f4f0', '#b9babb', '#2c2e30', '#55585b', '#1c1e20') },
  { id: 'skog', name: 'Skog', colors: color('#16291f', '#f2f3ea', '#b4c3b6', '#2d4337', '#4d6858', '#1f3529') },
  { id: 'marine', name: 'Marine', colors: color('#14233a', '#f1f3f6', '#b3bfd0', '#2a3c57', '#4c627f', '#1d2f49') },
  { id: 'burgunder', name: 'Burgunder', colors: color('#33141c', '#f8efe9', '#d3b9bb', '#4f2a33', '#7a4a55', '#401c26') },
  { id: 'espresso', name: 'Espresso', colors: color('#2a1e17', '#f7f0e6', '#cbbba9', '#443429', '#6d5747', '#36281f') },
  { id: 'light', name: 'Hvit', light: true, colors: LIGHT },
  { id: 'krem', name: 'Krem', light: true, colors: color('#faf3e4', '#2c241b', '#63584a', '#eadfc9', '#cdbfa4', '#fffbf1') },
  { id: 'sand', name: 'Sand', light: true, colors: color('#ece3d3', '#2a241c', '#5a5146', '#dacfbb', '#b9ac95', '#f6efe3') },
  { id: 'salvie', name: 'Salvie', light: true, colors: color('#e4ebdf', '#1f2a20', '#4c5a4e', '#cfdac9', '#a8b8a3', '#f1f5ee') },
  { id: 'himmel', name: 'Lyseblå', light: true, colors: color('#e3ecf3', '#1b2733', '#4a5866', '#cddae5', '#a3b5c5', '#f1f6fa') },
  { id: 'rosa', name: 'Lys rosa', light: true, colors: color('#f9e8e5', '#33201f', '#6a5150', '#ecd3cf', '#cfaeaa', '#fdf5f3') },
  { id: 'auto', name: 'Følger telefonen' }
];

/** Første verdi brukes på mørk bakgrunn, andre på lys. */
export const ACCENTS = [
  { id: 'emerald', name: 'Grønn', dark: '#8fd6b1', light: '#04684a' },
  { id: 'turkis', name: 'Turkis', dark: '#7fd4d2', light: '#0b5f66' },
  { id: 'blue', name: 'Blå', dark: '#9dc1f5', light: '#1d4fc4' },
  { id: 'lilla', name: 'Lilla', dark: '#cdb4f4', light: '#6536a8' },
  { id: 'rose', name: 'Rosa', dark: '#f2a3b3', light: '#b0173a' },
  { id: 'rod', name: 'Rød', dark: '#ff9d8f', light: '#a81c12' },
  { id: 'orange', name: 'Oransje', dark: '#f5ae84', light: '#a83c08' },
  { id: 'gold', name: 'Gull', dark: '#f0c46a', light: '#815300' },
  { id: 'slate', name: 'Grå', dark: '#d3d6d9', light: '#4b5158' }
];

export const FONTS = [
  { id: 'jakarta', name: 'Moderne', family: "'Plus Jakarta Sans', system-ui, sans-serif", weight: 700 },
  { id: 'inter', name: 'Enkel', family: 'Inter, system-ui, sans-serif', weight: 700 },
  { id: 'playfair', name: 'Elegant', family: "'Playfair Display', Georgia, serif", weight: 600 },
  { id: 'cormorant', name: 'Klassisk', family: "'Cormorant Garamond', Georgia, serif", weight: 700 },
  { id: 'lora', name: 'Lun', family: 'Lora, Georgia, serif', weight: 600 },
  { id: 'dmserif', name: 'Kraftig', family: "'DM Serif Display', Georgia, serif", weight: 400 },
  { id: 'josefin', name: 'Luftig', family: "'Josefin Sans', system-ui, sans-serif", weight: 600 },
  { id: 'oswald', name: 'Smal', family: "Oswald, 'Arial Narrow', sans-serif", weight: 500 },
  { id: 'caveat', name: 'Håndskrift', family: 'Caveat, cursive', weight: 700 }
];

export const LAYOUTS = [
  { id: 'liste', name: 'Liste' },
  { id: 'midtstilt', name: 'Midtstilt' },
  { id: 'kort', name: 'Kort' }
];
export const IMAGES = [
  { id: 'sma', name: 'Små' },
  { id: 'store', name: 'Store' },
  { id: 'ingen', name: 'Ingen' }
];
export const SIZES = [
  { id: 'vanlig', name: 'Vanlig' },
  { id: 'stor', name: 'Stor' }
];

const style = (name, background, accent, font, layout = 'liste', images = 'sma') => ({ name, look: { background, accent, font, layout, images } });

/** Ferdige stiler: ett trykk setter alt unntatt tekststørrelsen. */
export const STYLES = [
  style('Nordisk', 'skog', 'emerald', 'jakarta'),
  style('Vinbar', 'burgunder', 'gold', 'playfair', 'midtstilt', 'ingen'),
  style('Kafé', 'krem', 'orange', 'lora', 'liste', 'store'),
  style('Bistro', 'light', 'rod', 'dmserif', 'midtstilt'),
  style('Kyst', 'himmel', 'blue', 'josefin'),
  style('Gatemat', 'natt', 'orange', 'oswald', 'kort', 'store'),
  style('Bakeri', 'rosa', 'rose', 'caveat', 'kort'),
  style('Hage', 'salvie', 'emerald', 'cormorant'),
  style('Brun pub', 'espresso', 'gold', 'cormorant'),
  style('Havn', 'marine', 'turkis', 'inter', 'kort')
];

const find = (list, id) => list.find((x) => x.id === id);
const pick = (list, words, fallback) => (words.find((w) => find(list, w)) || fallback);

/** Fra feltene i Firestore til ett sett med valg. Ukjente verdier blir til standardvalg. */
export function readLook(restaurant) {
  const r = restaurant || {};
  const words = String(r.theme_mode || '').split(/\s+/).filter(Boolean);
  const oldFonts = { serif: 'playfair', sans: 'inter' };
  const font = r.font_family || r.font_style;
  return {
    background: pick(BACKGROUNDS, words, 'dark'),
    accent: find(ACCENTS, r.accent_color) ? r.accent_color : 'emerald',
    font: find(FONTS, oldFonts[font] || font) ? oldFonts[font] || font : 'jakarta',
    layout: pick(LAYOUTS, words, 'liste'),
    images: pick(IMAGES, words, 'sma'),
    size: pick(SIZES, words, 'vanlig'),
    colorHeadings: words.length > 1 // eldre menyer hadde ikke farge på overskriftene
  };
}

export const writeLook = (look) => ({
  accent_color: look.accent,
  font_family: look.font,
  theme_mode: [look.background, look.layout, look.images, look.size].join(' ')
});

export function lookColors(look, prefersLight = false) {
  const id = look.background === 'auto' ? (prefersLight ? 'light' : 'dark') : look.background;
  const background = find(BACKGROUNDS, id) || BACKGROUNDS[0];
  const accent = find(ACCENTS, look.accent) || ACCENTS[0];
  const colors = background.colors || TINTED_DARK[accent.id] || TINTED_DARK.slate;
  return { ...colors, light: !!background.light, aksent: background.light ? accent.light : accent.dark };
}

export const fontOf = (look) => find(FONTS, look.font) || FONTS[0];

/** Setter farger, skrift og oppsett på hele siden. */
export function applyLook(look, prefersLight) {
  const c = lookColors(look, prefersLight);
  const font = fontOf(look);
  const vars = { bak: c.bak, tekst: c.tekst, svak: c.svak, strek: c.strek, 'strek-sterk': c.sterk, kort: c.kort, aksent: c.aksent, overskrift: font.family, vekt: font.weight };
  for (const [name, value] of Object.entries(vars)) document.body.style.setProperty(`--${name}`, value);
  document.body.style.colorScheme = c.light ? 'light' : 'dark';
  document.body.className = `skrift-${font.id} oppsett-${look.layout} bilder-${look.images}${look.colorHeadings ? ' farget' : ''}`;
  document.documentElement.classList.toggle('tekst-stor', look.size === 'stor');
}
