// Gjestemenyen: meny.html?id=<sted>&bord=<nummer>&lang=<språk>
// Menyen lytter på Firestore, så endringer fra admin vises med en gang.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { getFirestore, collection, doc, onSnapshot } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { LANGUAGES, UI, allergenText, translateCategory, translateDish } from './sprak.js';

// Offentlig web-konfigurasjon. Tilgangen styres av firestore.rules.
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyBqhHxR2alXm667KkJSJ8eiLxzsOLZui9U',
  authDomain: 'smaksync.firebaseapp.com',
  projectId: 'smaksync',
  storageBucket: 'smaksync.firebasestorage.app',
  messagingSenderId: '247220233955',
  appId: '1:247220233955:web:4dd3a6269394575f2347d6'
};

/** Superadmin kan bytte til en egen Firebase-konfigurasjon i sin egen nettleser. */
function firebaseConfig() {
  try {
    return JSON.parse(localStorage.getItem('smaksync_firebase_config')) || FIREBASE_CONFIG;
  } catch {
    return FIREBASE_CONFIG;
  }
}

const $ = (id) => document.getElementById(id);
const text = (v) => (typeof v === 'string' ? v.trim() : '');

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) if (v !== undefined) node[k] = v;
  node.append(...children.filter(Boolean));
  return node;
}

/* Nettleseren kan nekte lagring (privat modus), derfor try/catch. */
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* valget gjelder da bare nå */ } }
};

const params = new URLSearchParams(location.search);
const restaurantId = text(params.get('id')) || 'restaurant_eik_og_gran';
const table = text(params.get('bord') || params.get('table') || '').slice(0, 20);
const isLanguage = (code) => LANGUAGES.some((l) => l.code === code);

let lang = [text(params.get('lang') || '').toLowerCase(), store.get('smaksync_guest_lang')].find(isLanguage) || 'no';
let showNorwegian = store.get('smaksync_guest_bilingual') !== 'false';
let query = '';
let restaurant; // undefined = hentes, null = finnes ikke
let dishes; // undefined = hentes
let failed = false;

/* ---------- Hode ---------- */

const imageUrl = (url) => (/^(https?:\/\/|data:image\/)/i.test(text(url)) ? text(url) : '');

function setImage(img, url) {
  const src = imageUrl(url);
  if (!src) { img.hidden = true; img.removeAttribute('src'); return; }
  if (img.getAttribute('src') === src) return;
  img.hidden = true;
  img.onload = () => { img.hidden = false; };
  img.onerror = () => { img.hidden = true; }; // ødelagt lenke gir ikke et tomt bilde
  img.src = src;
}

const prefersLight = matchMedia('(prefers-color-scheme: light)');

function applyLook() {
  const r = restaurant || {};
  const light = r.theme_mode === 'light' || (r.theme_mode === 'auto' && prefersLight.matches);
  const accent = ['emerald', 'gold', 'rose', 'orange', 'blue', 'slate'].includes(r.accent_color) ? r.accent_color : 'emerald';
  const fonts = { playfair: 'playfair', serif: 'playfair', inter: 'inter', sans: 'inter' };
  document.body.className = `tema-${light ? 'lys' : 'mork'} aksent-${accent} skrift-${fonts[r.font_family || r.font_style] || 'jakarta'}`;
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.body).backgroundColor;
}
prefersLight.addEventListener('change', () => restaurant && applyLook());

function renderHeader() {
  const ui = UI[lang];
  const r = restaurant || {};
  const name = text(r.name);

  document.documentElement.lang = LANGUAGES.find((l) => l.code === lang).locale;
  document.title = name ? `${name} – ${ui.menu.toLowerCase()}` : ui.menu;

  const tableText = table && `${ui.table} ${table}`;
  const tagline = text(r.tagline_above);
  $('bord').textContent = tagline && tableText ? `${tagline}, ${lang === 'de' ? tableText : tableText.toLowerCase()}` : tagline || tableText;
  $('innhold-topp').hidden = !restaurant;
  $('navn').textContent = name;
  $('om').textContent = text(r.tagline_below) || text(r.description);
  $('apent').textContent = text(r.opening_hours);
  setImage($('logo'), r.logo_url);
  setImage($('toppbilde'), r.cover_url || r.cover_image_url);

  $('tospraklig-rad').hidden = lang === 'no';
  $('tospraklig-tekst').textContent = ui.showNorwegian;
  $('tospraklig').checked = showNorwegian;

  const message = r.announcement?.enabled ? text(r.announcement.text) : '';
  $('kunngjoring').hidden = !message;
  $('kunngjoring-tekst').textContent = message;
  $('kunngjoring-tittel').textContent = ui.announcement[r.announcement?.type] || '';
  $('kunngjoring-tittel').hidden = !$('kunngjoring-tittel').textContent;

  const wifi = r.wifi?.enabled && text(r.wifi.ssid) ? r.wifi : null;
  $('wifi-knapp').hidden = !wifi;
  if (!wifi) toggleWifi(false);
  $('wifi-knapp').textContent = ui.wifi;
  $('wifi-nettverk-navn').textContent = `${ui.network}:`;
  $('wifi-nettverk').textContent = wifi ? text(wifi.ssid) : '';
  $('wifi-passord-navn').textContent = wifi && text(wifi.password) ? `${ui.password}:` : ui.noPassword;
  $('wifi-passord').textContent = wifi ? text(wifi.password) : '';
  $('wifi-kopier').hidden = !text(wifi?.password);
  $('wifi-kopier').textContent = ui.copy;

  $('sprak').setAttribute('aria-label', ui.language);
  $('sprak').value = lang;
  $('kategorier').setAttribute('aria-label', ui.categories);
  $('sok-knapp').setAttribute('aria-label', ui.search);
  $('sok').setAttribute('aria-label', ui.search);
  $('sok').placeholder = ui.search;
  $('allergi').textContent = ui.allergyNote;
  $('laget-med').textContent = ui.madeWith;
  $('prov-igjen').textContent = ui.retry;
}

/* ---------- Rettene ---------- */

function formatPrice(price) {
  const value = Number(price) || 0;
  const number = Number.isInteger(value) ? String(value) : value.toFixed(2);
  const local = number.replace('.', lang === 'en' ? '.' : ',');
  const currency = restaurant?.currency || 'kr';
  if (currency === '€' || currency === 'EUR') return `€\u00a0${local}`;
  if (currency === '$' || currency === 'USD') return `$\u00a0${number}`;
  return `${local}\u00a0${currency}`;
}

function matches(dish, shown) {
  if (!query) return true;
  const haystack = [dish.name, dish.description, dish.allergens, shown.name, shown.description, dish.allergens ? allergenText(dish.allergens, lang) : ''];
  return haystack.join(' ').toLowerCase().includes(query);
}

function renderDish(dish, shown) {
  const ui = UI[lang];
  const soldOut = dish.sold_out === true || dish.soldOut === true;
  const portion = text(dish.portion_info || dish.portionInfo);
  const badge = ui.badges[dish.badge];
  const src = imageUrl(dish.image_url || dish.imageUrl);
  const img = src && el('img', { alt: '', loading: 'lazy', width: 88, height: 88, onerror: () => img.remove(), src });
  const norwegian = lang !== 'no' && showNorwegian && shown.name !== text(dish.name);

  return el(
    'article',
    { className: soldOut ? 'utsolgt' : '' },
    el(
      'div',
      { className: 'hode' },
      el('h3', {}, shown.name, portion && el('span', { className: 'svak' }, ` ${portion}`)),
      el('p', { className: 'pris' }, soldOut ? ui.soldOut : formatPrice(dish.price))
    ),
    el(
      'div',
      { className: 'kropp' },
      el(
        'div',
        {},
        norwegian && el('p', { className: 'norsk svak', lang: 'nb' }, text(dish.name)),
        badge && el('p', { className: 'merke aksent' }, badge),
        shown.description && el('p', { className: 'beskrivelse svak' }, shown.description),
        el('p', { className: 'allergener svak' }, allergenText(dish.allergens, lang))
      ),
      img
    )
  );
}

function groups() {
  const order = Array.isArray(restaurant?.categories) ? restaurant.categories.filter((c) => text(c)) : [];
  const byCategory = new Map(order.map((c) => [c, []]));
  for (const dish of dishes || []) {
    const shown = translateDish(dish, lang);
    if (!matches(dish, shown)) continue;
    const category = text(dish.category) || '';
    if (!byCategory.has(category)) byCategory.set(category, []); // retter i en slettet kategori skal ikke forsvinne
    byCategory.get(category).push(renderDish(dish, shown));
  }
  return [...byCategory].filter(([, list]) => list.length);
}

let observer;
let holdUntil = 0;

function renderMenu() {
  const ui = UI[lang];
  const ready = restaurant && dishes;
  const found = ready ? groups() : [];

  $('kategorilinje').hidden = !ready || !dishes.length;
  $('kategorier').replaceChildren(
    ...found.map(([category], i) => el('a', { href: `#kategori-${i}` }, category ? translateCategory(category, lang) : ui.other))
  );
  $('retter').replaceChildren(
    ...found.map(([category, list], i) =>
      el('section', { className: 'gruppe', id: `kategori-${i}` }, el('h2', {}, category ? translateCategory(category, lang) : ui.other), ...list)
    )
  );

  let message = '';
  if (failed) message = ui.failed;
  else if (restaurant === null) message = ui.notFound;
  else if (!ready) message = ui.loading;
  else if (!dishes.length) message = ui.empty;
  else if (!found.length) message = ui.noHits;
  $('melding').hidden = !message;
  $('melding-tekst').textContent = message;
  $('prov-igjen').hidden = !failed;

  // Marker kategorien gjesten leser akkurat nå
  observer?.disconnect();
  observer = new IntersectionObserver((entries) => {
    const top = entries.find((e) => e.isIntersecting);
    if (top && Date.now() > holdUntil) markCategory(top.target.id);
  }, { rootMargin: '-80px 0px -65% 0px' });
  document.querySelectorAll('.gruppe').forEach((g) => observer.observe(g));
}

function markCategory(id) {
  const row = $('kategorier');
  for (const a of row.children) {
    const current = a.hash === `#${id}`;
    if (current) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
    // Rull bare raden sidelengs, aldri selve siden
    if (current) row.scrollTo({ left: a.offsetLeft - row.offsetLeft - 16 });
  }
}

function render() {
  renderHeader();
  renderMenu();
}

/* ---------- Valg gjesten gjør ---------- */

// Nederste kategori når sjelden toppen av skjermen, så et trykk markerer den direkte.
$('kategorier').addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link) return;
  holdUntil = Date.now() + 1000;
  markCategory(link.hash.slice(1));
});

$('sprak').append(...LANGUAGES.map((l) => el('option', { value: l.code, lang: l.locale }, l.native)));
$('sprak').addEventListener('change', (e) => {
  lang = e.target.value;
  store.set('smaksync_guest_lang', lang);
  const url = new URL(location);
  if (lang === 'no') url.searchParams.delete('lang');
  else url.searchParams.set('lang', lang);
  history.replaceState({}, '', url);
  render();
});

$('tospraklig').addEventListener('change', (e) => {
  showNorwegian = e.target.checked;
  store.set('smaksync_guest_bilingual', String(showNorwegian));
  renderMenu();
});

function toggleWifi(open) {
  $('wifi').hidden = !open;
  $('wifi-knapp').setAttribute('aria-expanded', String(open));
}
$('wifi-knapp').addEventListener('click', () => toggleWifi($('wifi').hidden));
$('wifi-kopier').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('wifi-passord').textContent);
    $('wifi-kopier').textContent = UI[lang].copied;
    setTimeout(() => { $('wifi-kopier').textContent = UI[lang].copy; }, 2000);
  } catch {
    getSelection().selectAllChildren($('wifi-passord')); // gjesten kan kopiere selv
  }
});

$('sok-knapp').addEventListener('click', () => {
  const open = $('sok').hidden;
  $('sok').hidden = !open;
  $('sok-knapp').setAttribute('aria-expanded', String(open));
  document.body.parentElement.classList.toggle('sokt', open);
  if (open) $('sok').focus();
  else if (query) { query = ''; $('sok').value = ''; renderMenu(); }
});
$('sok').addEventListener('input', (e) => {
  query = e.target.value.trim().toLowerCase();
  renderMenu();
});
$('prov-igjen').addEventListener('click', () => location.reload());

/* ---------- Data fra Firestore ---------- */

function fail(err) {
  console.error('Kunne ikke hente menyen:', err);
  // Har gjesten allerede en meny på skjermen, lar vi den stå.
  if (restaurant && dishes) return;
  failed = true;
  render();
}

render();

try {
  const db = getFirestore(initializeApp(firebaseConfig()));
  onSnapshot(doc(db, 'restaurants', restaurantId), (snap) => {
    // Uten nett svarer Firestore «finnes ikke» fra et tomt mellomlager. Vent da på serveren.
    if (!snap.exists() && snap.metadata.fromCache) return;
    restaurant = snap.exists() ? snap.data() : null;
    failed = false;
    if (restaurant) applyLook();
    render();
  }, fail);
  onSnapshot(collection(db, 'restaurants', restaurantId, 'menu_items'), (snap) => {
    if (snap.empty && snap.metadata.fromCache) return;
    dishes = snap.docs.map((d) => d.data());
    failed = false;
    renderMenu();
  }, fail);
  setTimeout(() => {
    if (restaurant === undefined || (restaurant && !dishes)) fail(new Error('Ikke svar innen 12 sekunder'));
  }, 12000);
} catch (err) {
  fail(err);
}
