// Panelet til eieren: admin.html?id=<sted>
// Faner og retter ligger i adressen (#utseende, #rett/<id>), så tilbakeknappen på mobilen virker.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { getFirestore, addDoc, collection, deleteDoc, doc, getDoc, onSnapshot, updateDoc, writeBatch } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import qrcode from 'qrcode-generator';
import { FIREBASE_CONFIG } from '../firebase.js';
import { translateCategory, translateDish } from '../meny/sprak.js';
import { ACCENTS, BACKGROUNDS, FONTS, IMAGES, LAYOUTS, SIZES, STYLES, fontOf, lookColors, readLook, writeLook } from '../meny/utseende.js';
import { ALLERGENS, NONE, formatAllergens, parseAllergens } from './allergener.js';
import { shrinkImage } from './bilde.js';
import { DEFAULT_CATEGORIES, SAMPLE_DISHES } from './eksempel.js';
import { $, busy, copy, el, notify, pageUrl, text } from './felles.js';
import { CODE_LENGTH, credentialsFor, isAdmin, loginError, normalizeCode, saveError } from './tilgang.js';

const restaurantId = text(new URLSearchParams(location.search).get('id')) || 'restaurant_eik_og_gran';

// Leon bruker Google-innloggingen fra superpanelet. Eieren har en egen app, så de to ikke blandes.
const adminApp = initializeApp(FIREBASE_CONFIG);
const ownerApp = initializeApp(FIREBASE_CONFIG, `eier-${restaurantId}`);
const adminAuth = getAuth(adminApp);
const ownerAuth = getAuth(ownerApp);
let db = getFirestore(ownerApp);

const place = () => doc(db, 'restaurants', restaurantId);
const dishRef = (id) => doc(db, 'restaurants', restaurantId, 'menu_items', id);
const dishCollection = () => collection(db, 'restaurants', restaurantId, 'menu_items');
const now = () => new Date().toISOString();

let adminSession = false;
let restaurant = null;
let dishes = null;
let stops = [];

/* ---------- Innlogging ---------- */

const firstUser = (auth) =>
  new Promise((resolve) => {
    const stop = onAuthStateChanged(auth, (user) => { stop(); resolve(user); }, () => resolve(null));
  });

/** Reglene lar bare riktig konto lese dette dokumentet, så et svar betyr tilgang. */
async function ownerHasAccess(user) {
  try {
    const snap = await getDoc(doc(db, 'restaurant_access', restaurantId));
    return snap.exists() && snap.data().uid === user.uid;
  } catch (err) {
    if (err.code === 'permission-denied') return false;
    throw err;
  }
}

function showError(id, message) {
  $(id).textContent = message;
  $(id).hidden = !message;
}

function lock(message = '') {
  stops.forEach((stop) => stop());
  stops = [];
  restaurant = null;
  dishes = null;
  resetDrafts();
  $('panel').hidden = true;
  $('innlogging').hidden = false;
  $('kode').value = '';
  showError('kodefeil', message);
}

function open() {
  $('innlogging').hidden = true;
  $('panel').hidden = false;
  listen();
  route();
}

$('se-menyen').href = pageUrl('meny', restaurantId);

async function start() {
  // Navnet på stedet er offentlig og kan vises før innlogging
  getDoc(place()).then(
    (snap) => {
      $('stedsnavn-las').textContent = snap.exists() ? text(snap.data().name) || restaurantId : 'Vi fant ikke dette stedet';
    },
    () => { $('stedsnavn-las').textContent = 'Logg inn'; }
  );
  if (isAdmin(await firstUser(adminAuth))) {
    adminSession = true;
    db = getFirestore(adminApp);
    $('logg-ut').textContent = 'Til superpanelet';
    return open();
  }
  const owner = await firstUser(ownerAuth);
  if (!owner) return $('kode').focus();
  try {
    if (await ownerHasAccess(owner)) return open();
    await signOut(ownerAuth);
    lock('Koden du brukte sist, gjelder ikke lenger. Skriv den nye.');
  } catch {
    showError('kodefeil', 'Fikk ikke sjekket innloggingen. Sjekk nettet og last siden på nytt.');
  }
}

$('kodeskjema').addEventListener('submit', async (e) => {
  e.preventDefault();
  const code = normalizeCode($('kode').value);
  showError('kodefeil', '');
  if (code.length !== CODE_LENGTH) {
    $('kode').focus();
    return showError('kodefeil', `Koden har ${CODE_LENGTH} tegn.`);
  }
  await busy($('logg-inn'), 'Logger inn …', async () => {
    try {
      const { email, password } = await credentialsFor(restaurantId, code);
      const { user } = await signInWithEmailAndPassword(ownerAuth, email, password);
      if (await ownerHasAccess(user)) return open();
      await signOut(ownerAuth);
      showError('kodefeil', 'Koden gjelder ikke lenger. Be Aabakstudio om en ny.');
    } catch (err) {
      showError('kodefeil', loginError(err));
    }
  });
});

$('logg-ut').addEventListener('click', async () => {
  if (!leaveOk()) return;
  resetDrafts();
  if (adminSession) return void (location.href = 'superadmin.html');
  await signOut(ownerAuth).catch(() => {});
  lock();
});

/* ---------- Data ---------- */

function dataError(err) {
  console.error('Firestore:', err);
  showError('datafeil', `Fikk ikke hentet menyen. ${saveError(err)}`);
}

function listen() {
  stops = [
    onSnapshot(place(), (snap) => {
      if (!snap.exists()) {
        if (!snap.metadata.fromCache) showError('datafeil', 'Dette stedet finnes ikke lenger. Skriv til aabakstudio@gmail.com.');
        return;
      }
      showError('datafeil', '');
      const first = !restaurant;
      const lookWasSaved = first || !lookChanged();
      restaurant = snap.data();
      if (lookWasSaved) resetLook();
      if (first || !placeChanged) fillPlace();
      renderPlaceName();
      renderDishes();
      renderCategories();
      renderLook();
      if (first) route();
    }, dataError),
    onSnapshot(dishCollection(), (snap) => {
      if (snap.empty && snap.metadata.fromCache) return;
      dishes = snap.docs.map((d) => {
        const v = d.data();
        return {
          id: d.id,
          name: text(v.name) || 'Uten navn',
          name_en: text(v.name_en),
          description: text(v.description || v.desc),
          description_en: text(v.description_en || v.desc_en),
          allergens: text(v.allergens),
          price: Number(v.price) || 0,
          category: text(v.category) || 'Hovedrett',
          badge: v.badge || 'none',
          portion_info: text(v.portion_info || v.portion),
          image_url: text(v.image_url || v.imageUrl),
          sold_out: v.sold_out === true || v.soldOut === true
        };
      });
      renderDishes();
      renderCategories();
      if (!editing) route();
    }, dataError)
  ];
}

const savePlace = (fields) => updateDoc(place(), { ...fields, updated_at: now() });

function renderPlaceName() {
  $('stedsnavn').textContent = text(restaurant.name) || restaurantId;
  document.title = `${text(restaurant.name) || 'Panelet'} | SmakSync`;
}

/* ---------- Faner ---------- */

const TABS = ['meny', 'utseende', 'sted', 'bord'];
let currentHash = location.hash;

function leaveOk() {
  if (editing && dishChanged && !confirm('Du har ikke lagret endringene på retten. Vil du forkaste dem?')) return false;
  if (lookChanged() && !confirm('Du har ikke lagret det nye utseendet. Vil du forkaste det?')) return false;
  if (placeChanged && !confirm('Du har ikke lagret endringene om stedet. Vil du forkaste dem?')) return false;
  return true;
}

window.addEventListener('hashchange', () => {
  if (location.hash === currentHash) return;
  if (!leaveOk()) {
    history.pushState(null, '', currentHash || '#meny');
    return;
  }
  resetDrafts();
  currentHash = location.hash;
  route();
  scrollTo(0, 0);
});
window.addEventListener('beforeunload', (e) => {
  if ((editing && dishChanged) || lookChanged() || placeChanged) e.preventDefault();
});

/** Kaster endringer som ikke er lagret. */
function resetDrafts() {
  dishChanged = false;
  placeChanged = false;
  editing = null;
  if (restaurant) {
    resetLook();
    renderLook();
    fillPlace();
  } else {
    draft = null;
    $('lagrelinje').hidden = true;
  }
}

function route() {
  const [name, id] = location.hash.slice(1).split('/');
  const tab = TABS.includes(name) ? name : 'meny';
  TABS.forEach((t) => { $(`fane-${t}`).hidden = t !== tab; });
  document.querySelectorAll('.faner a').forEach((a) => {
    if (a.hash === `#${tab}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (tab === 'utseende') showPreview();
  if (tab === 'bord') renderTables();

  if (name === 'ny' && restaurant) openDish(null);
  else if (name === 'rett' && dishes) openDish(dishes.find((d) => d.id === decodeURIComponent(id || '')) || undefined);
  else openDish(undefined);
  renderSaveBar();
}

/* ---------- Menyen ---------- */

const categories = () => (Array.isArray(restaurant?.categories) ? restaurant.categories.filter((c) => text(c)) : DEFAULT_CATEGORIES);
/** Rettens kategori kan være slettet. Den vises da likevel, som i gjestemenyen. */
const allCategories = () => [...new Set([...categories(), ...(dishes || []).map((d) => d.category)])];
const shown = (category) => translateCategory(category, 'no');

function price(value) {
  const number = Number.isInteger(value) ? String(value) : value.toFixed(2).replace('.', ',');
  const currency = restaurant?.currency || 'kr';
  return ['€', '$'].includes(currency) ? `${currency} ${number}` : `${number} ${currency}`;
}

function renderDishes() {
  if (!restaurant || !dishes) return;
  const out = dishes.filter((d) => d.sold_out).length;
  $('menystatus').replaceChildren(
    el('strong', {}, !dishes.length ? 'Menyen er tom' : out === 0 ? 'Alt er på menyen' : out === 1 ? '1 rett er utsolgt' : `${out} retter er utsolgt`)
  );
  $('tom').hidden = dishes.length > 0;
  const focused = document.activeElement?.dataset?.dish;
  $('retter').replaceChildren(
    ...allCategories()
      .map((category) => [category, dishes.filter((d) => d.category === category)])
      .filter(([, list]) => list.length)
      .map(([category, list]) => el('div', { className: 'gruppe' }, el('h2', {}, shown(category)), list.map(dishRow)))
  );
  if (focused) $('retter').querySelector(`button[data-dish="${CSS.escape(focused)}"]`)?.focus();
}

function dishRow(dish) {
  const toggle = el('button', {
    type: 'button', className: 'bryter', role: 'switch', 'data-dish': dish.id,
    'aria-checked': String(!dish.sold_out), 'aria-label': `${dish.name} er på menyen`,
    onclick: async () => {
      toggle.disabled = true;
      try {
        await updateDoc(dishRef(dish.id), { sold_out: !dish.sold_out, updated_at: now() });
      } catch (err) {
        toggle.disabled = false;
        notify(`Ble ikke lagret. ${saveError(err)}`, true);
      }
    }
  }, dish.sold_out ? 'Utsolgt' : 'På menyen');
  return el(
    'div',
    { className: `rad${dish.sold_out ? ' utsolgt' : ''}${editing?.id === dish.id ? ' valgt' : ''}` },
    el('a', { className: 'rett', href: `#rett/${encodeURIComponent(dish.id)}` }, el('b', {}, dish.name), el('span', { className: 'svak' }, price(dish.price))),
    toggle
  );
}

$('fyll-eksempel').addEventListener('click', (e) =>
  busy(e.target, 'Fyller inn …', async () => {
    try {
      const batch = writeBatch(db);
      SAMPLE_DISHES.forEach((dish) => batch.set(doc(dishCollection()), { ...dish, created_at: now() }));
      await batch.commit();
      notify('Eksempelmenyen er lagt inn');
    } catch (err) {
      notify(`Ble ikke lagret. ${saveError(err)}`, true);
    }
  })
);

/* ---------- Kategorier ---------- */

$('vis-kategorier').addEventListener('click', () => {
  const show = $('kategoriboks').hidden;
  $('kategoriboks').hidden = !show;
  $('vis-kategorier').setAttribute('aria-expanded', String(show));
  $('vis-kategorier').textContent = show ? 'Skjul kategorier' : 'Endre kategorier';
});

async function saveCategories(list, message, renamed) {
  try {
    // Reglene slår opp tilgangen for hver rett, og én lagring tåler et begrenset antall oppslag.
    // Stopper det halvveis, vises alle rettene fortsatt, for en ukjent kategori vises også.
    const moving = renamed ? dishes.filter((d) => d.category === renamed.from) : [];
    for (let i = 0; i < moving.length; i += 8) {
      const batch = writeBatch(db);
      moving.slice(i, i + 8).forEach((d) => batch.update(dishRef(d.id), { category: renamed.to, price: d.price }));
      await batch.commit();
    }
    await savePlace({ categories: list });
    notify(message);
    return true;
  } catch (err) {
    notify(`Ble ikke lagret. ${saveError(err)}`, true);
    renderCategories();
    return false;
  }
}

const exists = (name, except) => categories().some((c) => c !== except && [c, shown(c)].some((n) => n.toLowerCase() === name.toLowerCase()));

const icon = (path) => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  for (const [k, v] of Object.entries({ width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' })) svg.setAttribute(k, v);
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  line.setAttribute('d', path);
  svg.append(line);
  return svg;
};

function renderCategories() {
  if (!restaurant) return;
  const list = categories();
  $('kategoriliste').replaceChildren(
    ...list.map((category, i) => {
      const input = el('input', { type: 'text', maxLength: 60, value: shown(category), 'aria-label': `Navn på kategorien ${shown(category)}` });
      input.addEventListener('change', async () => {
        const name = input.value.trim();
        if (!name || name === shown(category)) return void (input.value = shown(category));
        if (exists(name, category)) {
          input.value = shown(category);
          return notify('Den kategorien finnes allerede.', true);
        }
        await saveCategories(list.map((c) => (c === category ? name : c)), 'Navnet er endret', { from: category, to: name });
      });
      const move = (by) => {
        const next = [...list];
        [next[i], next[i + by]] = [next[i + by], next[i]];
        return saveCategories(next, 'Rekkefølgen er endret');
      };
      const count = (dishes || []).filter((d) => d.category === category).length;
      return el(
        'li', {}, input,
        el('button', { type: 'button', className: 'ikon', 'aria-label': `Flytt ${shown(category)} opp`, disabled: i === 0, onclick: () => move(-1) }, icon('m6 15 6-6 6 6')),
        el('button', { type: 'button', className: 'ikon', 'aria-label': `Flytt ${shown(category)} ned`, disabled: i === list.length - 1, onclick: () => move(1) }, icon('m6 9 6 6 6-6')),
        el('button', {
          type: 'button', className: 'ikon', 'aria-label': `Slett ${shown(category)}`,
          onclick: () => {
            if (count) return notify(`Flytt eller slett ${count === 1 ? 'retten' : `de ${count} rettene`} i ${shown(category)} først.`, true);
            if (confirm(`Slette kategorien ${shown(category)}?`)) saveCategories(list.filter((c) => c !== category), 'Kategorien er slettet');
          }
        }, icon('M6 6l12 12M18 6 6 18'))
      );
    })
  );
  const selected = $('r-kategori').value;
  $('r-kategori').replaceChildren(...allCategories().map((c) => el('option', { value: c }, shown(c))));
  if (allCategories().includes(selected)) $('r-kategori').value = selected;
}

$('ny-kategori').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = $('ny-kategori-navn').value.trim();
  if (!name) return $('ny-kategori-navn').focus();
  if (exists(name)) return notify('Den kategorien finnes allerede.', true);
  if (await saveCategories([...categories(), name], 'Kategorien er lagt til')) $('ny-kategori-navn').value = '';
});

/* ---------- Én rett ---------- */

let editing = null; // retten som er åpen, { id: null } for en ny
let dishChanged = false;
let allergens = new Map();
let dishImage = '';

function openDish(dish) {
  if (dish !== undefined && editing && editing.id === (dish?.id ?? null)) return; // allerede åpen, behold det som er skrevet
  editing = dish === undefined ? null : dish || { id: null, name: '', price: '', description: '', allergens: '', badge: 'none' };
  dishChanged = false;
  $('fane-meny').classList.toggle('redigerer', !!editing);
  $('rettskjema').hidden = !editing;
  $('ingen-rett').hidden = !!editing;
  renderDishes();
  if (!editing) return;

  const isNew = editing.id === null;
  renderCategories();
  showError('r-feil', '');
  $('r-tittel').textContent = isNew ? 'Ny rett' : 'Endre retten';
  $('r-navn').value = editing.name;
  $('r-pris').value = String(editing.price).replace('.', ',');
  $('r-kategori').value = editing.category || allCategories()[0] || '';
  $('r-om').value = editing.description;
  $('r-navn-en').value = editing.name_en || '';
  $('r-om-en').value = editing.description_en || '';
  $('r-merke').value = editing.badge;
  if ($('r-merke').selectedIndex < 0) $('r-merke').value = 'none';
  $('r-mengde').value = editing.portion_info || '';
  $('r-mer').open = false;
  $('r-lagre').textContent = isNew ? 'Legg til i menyen' : 'Lagre';
  $('r-slett').hidden = isNew;
  allergens = parseAllergens(editing.allergens);
  dishImage = editing.image_url || '';
  renderAllergens();
  renderDishImage();
  (isNew ? $('r-navn') : $('r-tittel')).focus({ preventScroll: true });
}

function toggleButton(label, pressed, onclick) {
  return el('button', { type: 'button', className: 'valg', 'aria-pressed': String(pressed), onclick }, label);
}

function renderAllergens() {
  const change = (edit) => () => {
    edit();
    dishChanged = true;
    const label = document.activeElement?.textContent;
    renderAllergens();
    [...$('rettskjema').querySelectorAll('.valg')].find((b) => b.textContent === label)?.focus();
  };
  const toggle = (value) => change(() => {
    if (allergens.has(value)) return allergens.delete(value);
    if (value === NONE) allergens.clear();
    else allergens.delete(NONE);
    allergens.set(value, []);
  });
  const known = [...ALLERGENS.map((a) => a.value), NONE];
  const unknown = [...allergens.keys()].filter((name) => !known.includes(name));

  $('r-allergener').replaceChildren(
    ...ALLERGENS.map((a) => toggleButton(a.label || a.value, allergens.has(a.value), toggle(a.value))),
    ...unknown.map((name) => toggleButton(name, true, toggle(name))),
    toggleButton('Ingen av disse', allergens.has(NONE), toggle(NONE))
  );
  $('r-typer').replaceChildren(
    ...ALLERGENS.filter((a) => a.kinds && allergens.has(a.value)).map((a) => {
      const chosen = allergens.get(a.value);
      const kinds = [...new Set([...a.kinds, ...chosen])];
      return el(
        'div', { className: 'typer' }, el('span', { className: 'etikett' }, a.ask),
        el('div', { className: 'valgrad' }, kinds.map((kind) =>
          toggleButton(kind[0].toUpperCase() + kind.slice(1), chosen.includes(kind), change(() => {
            allergens.set(a.value, chosen.includes(kind) ? chosen.filter((k) => k !== kind) : [...chosen, kind]);
          }))
        ))
      );
    })
  );
  $('r-allergenhint').textContent = allergens.size ? '' : 'Velger du ingen, står det «Allergener er ikke oppgitt» i menyen.';
}

/** Bilde med knapper for å velge, bytte og fjerne. */
function imagePicker(box, { value, kind, name, onChange }) {
  const id = `${box.id}-fil`;
  const input = el('input', { type: 'file', id, accept: 'image/*' });
  input.addEventListener('change', async () => {
    const file = input.files[0];
    if (!file) return;
    const label = box.querySelector('label');
    label.textContent = 'Gjør klart bildet …';
    try {
      onChange(await shrinkImage(file, kind));
    } catch (err) {
      notify(err.message, true);
      imagePicker(box, { value, kind, name, onChange });
    }
  });
  const isImage = /^(https?:\/\/|data:image\/)/i.test(value);
  box.replaceChildren(
    ...[
      isImage && el('img', { src: value, alt: `${name} som er valgt` }),
      el('div', { className: 'lenker' }, input, el('label', { className: isImage ? 'tekstknapp' : 'knapp', htmlFor: id }, isImage ? 'Bytt bilde' : 'Velg bilde'),
        isImage && el('button', { type: 'button', className: 'tekstknapp', onclick: () => onChange('') }, 'Fjern'))
    ].filter(Boolean)
  );
}

function renderDishImage() {
  imagePicker($('r-bilde'), {
    value: dishImage, kind: 'rett', name: 'Bildet av retten',
    onChange: (value) => { dishImage = value; dishChanged = true; renderDishImage(); }
  });
}

$('rettskjema').addEventListener('input', () => { dishChanged = true; });

$('r-foresla').addEventListener('click', () => {
  const name = $('r-navn').value.trim();
  if (!name) {
    $('r-navn').focus();
    return notify('Skriv navnet på retten først.', true);
  }
  const suggestion = translateDish({ name, description: $('r-om').value.trim() }, 'en');
  $('r-navn-en').value = suggestion.name;
  $('r-om-en').value = suggestion.description;
  dishChanged = true;
  notify('Les gjennom forslaget før du lagrer');
});

$('rettskjema').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = $('r-navn').value.trim();
  const value = Number($('r-pris').value.trim().replace(/\s/g, '').replace(',', '.'));
  if (!name) { $('r-navn').focus(); return showError('r-feil', 'Skriv navnet på retten.'); }
  if (!$('r-pris').value.trim() || !Number.isFinite(value) || value < 0) { $('r-pris').focus(); return showError('r-feil', 'Skriv prisen som et tall, for eksempel 195.'); }
  showError('r-feil', '');

  const fields = {
    name, price: value,
    category: $('r-kategori').value,
    description: $('r-om').value.trim(),
    allergens: formatAllergens(allergens),
    name_en: $('r-navn-en').value.trim(),
    description_en: $('r-om-en').value.trim(),
    badge: $('r-merke').value,
    portion_info: $('r-mengde').value.trim(),
    image_url: dishImage
  };
  await busy($('r-lagre'), 'Lagrer …', async () => {
    try {
      if (editing.id === null) await addDoc(dishCollection(), { ...fields, sold_out: false, created_at: now() });
      else await updateDoc(dishRef(editing.id), { ...fields, updated_at: now() });
      dishChanged = false;
      location.hash = '#meny';
      notify(`${name} er lagret`);
    } catch (err) {
      console.error(err);
      showError('r-feil', `Ble ikke lagret. ${saveError(err)}`);
    }
  });
});

$('r-slett').addEventListener('click', async () => {
  const { id, name } = editing;
  if (!confirm(`Slette ${name}? Dette kan ikke angres.`)) return;
  try {
    await deleteDoc(dishRef(id));
    dishChanged = false;
    location.hash = '#meny';
    notify(`${name} er slettet`);
  } catch (err) {
    showError('r-feil', `Ble ikke slettet. ${saveError(err)}`);
  }
});

/* ---------- Utseende ---------- */

let draft = null; // { look, logo, cover }

const savedLook = () => ({ look: readLook(restaurant), logo: text(restaurant.logo_url), cover: text(restaurant.cover_url || restaurant.cover_image_url) });
const lookKey = (d) => JSON.stringify([writeLook(d.look), d.logo, d.cover]);
function lookChanged() { return !!draft && !!restaurant && lookKey(draft) !== lookKey(savedLook()); }
function resetLook() { draft = savedLook(); }

function changeLook(change) {
  draft = { ...draft, look: { ...draft.look, ...change, colorHeadings: true } };
  renderLook();
}

function sendPreview() {
  if (draft && $('ramme').contentWindow) $('ramme').contentWindow.postMessage({ type: 'smaksync-utseende', ...draft }, location.origin);
}
window.addEventListener('message', (e) => {
  if (e.origin === location.origin && e.source === $('ramme').contentWindow && e.data?.type === 'smaksync-klar') sendPreview();
});
function showPreview() {
  if (!$('ramme').getAttribute('src')) $('ramme').src = pageUrl('meny', restaurantId, '&forhandsvis=1');
}

const phoneLight = matchMedia('(prefers-color-scheme: light)');

function renderLook() {
  if (!draft) return;
  const { look } = draft;
  const focused = document.activeElement?.closest?.('.velgere button')?.dataset.valg;
  const button = (group, id, props, ...children) => el('button', { type: 'button', 'data-valg': `${group}-${id}`, ...props }, ...children);

  $('u-stiler').replaceChildren(
    ...STYLES.map((s) => {
      const c = lookColors(s.look);
      const font = fontOf(s.look);
      const node = button('stil', s.name, {
        className: 'stil',
        'aria-pressed': String(Object.entries(s.look).every(([k, v]) => look[k] === v)),
        onclick: () => changeLook(s.look)
      }, el('b', {}, s.name), el('span', {}, 'Dagens rett'));
      node.style.cssText = `background:${c.bak};color:${c.tekst}`;
      node.firstChild.style.cssText = `font-family:${font.family};font-weight:${font.weight};color:${c.aksent}`;
      return node;
    })
  );
  $('u-bakgrunn').replaceChildren(
    ...BACKGROUNDS.map((b) => {
      const c = lookColors({ ...look, background: b.id }, phoneLight.matches);
      const node = button('bakgrunn', b.id, { className: 'prove', 'aria-pressed': String(look.background === b.id), onclick: () => changeLook({ background: b.id }) }, b.name);
      const dark = lookColors({ ...look, background: 'dark' });
      node.style.cssText = b.id === 'auto'
        ? `background:linear-gradient(135deg,${dark.bak} 50%,#fafaf8 50%);color:transparent;grid-column:span 2`
        : `background:${c.bak};color:${c.tekst}`;
      if (b.id === 'auto') node.replaceChildren(Object.assign(el('span', {}, b.name), { style: 'background:#fff;color:#141619;padding:0.125rem 0.375rem;border-radius:0.25rem' }));
      return node;
    })
  );
  $('u-farge').replaceChildren(
    ...ACCENTS.map((a) => {
      const c = lookColors({ ...look, accent: a.id }, phoneLight.matches);
      const node = button('farge', a.id, { className: 'prove', 'aria-pressed': String(look.accent === a.id), onclick: () => changeLook({ accent: a.id }) }, a.name);
      node.style.cssText = `background:${c.bak};color:${c.aksent};font-weight:700`;
      return node;
    })
  );
  $('u-skrift').replaceChildren(
    ...FONTS.map((f) => {
      const node = button('skrift', f.id, { className: 'skrift', 'aria-pressed': String(look.font === f.id), onclick: () => changeLook({ font: f.id }) }, f.name);
      node.style.cssText = `font-family:${f.family};font-weight:${f.weight}`;
      return node;
    })
  );
  const row = (box, list, key) => box.replaceChildren(
    ...list.map((o) => button(key, o.id, { className: 'valg', 'aria-pressed': String(look[key] === o.id), onclick: () => changeLook({ [key]: o.id }) }, o.name))
  );
  row($('u-oppsett'), LAYOUTS, 'layout');
  row($('u-bilder'), IMAGES, 'images');
  row($('u-tekst'), SIZES, 'size');
  imagePicker($('u-logo'), { value: draft.logo, kind: 'logo', name: 'Logoen', onChange: (logo) => { draft = { ...draft, logo }; renderLook(); } });
  imagePicker($('u-topp'), { value: draft.cover, kind: 'topp', name: 'Toppbildet', onChange: (cover) => { draft = { ...draft, cover }; renderLook(); } });

  if (focused) document.querySelector(`[data-valg="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true });
  sendPreview();
  renderSaveBar();
}

function renderSaveBar() {
  const show = lookChanged() && !$('fane-utseende').hidden;
  $('lagrelinje').hidden = !show;
  document.body.classList.toggle('ulagret', show);
}

$('u-angre').addEventListener('click', () => { resetLook(); renderLook(); });
$('u-lagre').addEventListener('click', () =>
  busy($('u-lagre'), 'Lagrer …', async () => {
    try {
      await savePlace({ ...writeLook(draft.look), logo_url: draft.logo, cover_url: draft.cover });
      renderSaveBar();
      notify('Gjestene ser det nye utseendet nå');
    } catch (err) {
      console.error(err);
      notify(`Ble ikke lagret. ${saveError(err)}`, true);
    }
  })
);

/* ---------- Om stedet ---------- */

let placeChanged = false;

function setSwitch(name, on) {
  $(`s-${name}-pa`).setAttribute('aria-checked', String(on));
  $(`s-${name}-pa`).textContent = on ? 'Vises' : 'Skjult';
  $(`s-${name}-boks`).hidden = !on;
}
const isOn = (name) => $(`s-${name}-pa`).getAttribute('aria-checked') === 'true';

function fillPlace() {
  const r = restaurant;
  placeChanged = false;
  $('s-navn').value = text(r.name);
  $('s-over').value = text(r.tagline_above);
  $('s-under').value = text(r.tagline_below) || text(r.description);
  $('s-tid').value = text(r.opening_hours);
  $('s-valuta').value = r.currency || 'kr';
  if ($('s-valuta').selectedIndex < 0) $('s-valuta').value = 'kr';
  $('s-beskjed').value = text(r.announcement?.text);
  $('s-beskjed-type').value = r.announcement?.type || 'info';
  if ($('s-beskjed-type').selectedIndex < 0) $('s-beskjed-type').value = 'info';
  $('s-nett').value = text(r.wifi?.ssid);
  $('s-passord').value = text(r.wifi?.password);
  setSwitch('beskjed', r.announcement?.enabled === true);
  setSwitch('wifi', r.wifi?.enabled === true);
  showError('s-feil', '');
}

$('stedskjema').addEventListener('input', () => { placeChanged = true; });
for (const name of ['beskjed', 'wifi']) $(`s-${name}-pa`).addEventListener('click', () => { setSwitch(name, !isOn(name)); placeChanged = true; });

$('stedskjema').addEventListener('submit', async (e) => {
  e.preventDefault();
  const fail = (id, message) => { $(id).focus(); showError('s-feil', message); };
  if (!$('s-navn').value.trim()) return fail('s-navn', 'Skriv navnet på stedet.');
  if (isOn('beskjed') && !$('s-beskjed').value.trim()) return fail('s-beskjed', 'Skriv beskjeden, eller skru den av.');
  if (isOn('wifi') && !$('s-nett').value.trim()) return fail('s-nett', 'Skriv navnet på wifi-nettet, eller skru det av.');
  showError('s-feil', '');
  await busy($('s-lagre'), 'Lagrer …', async () => {
    try {
      const fields = {
        name: $('s-navn').value.trim(),
        tagline_above: $('s-over').value.trim(),
        tagline_below: $('s-under').value.trim(),
        opening_hours: $('s-tid').value.trim(),
        currency: $('s-valuta').value,
        announcement: { enabled: isOn('beskjed'), type: $('s-beskjed-type').value, text: $('s-beskjed').value.trim() },
        wifi: { enabled: isOn('wifi'), ssid: $('s-nett').value.trim(), password: $('s-passord').value.trim() }
      };
      if (restaurant.description) fields.description = ''; // eldre felt som ellers ville vist gammel tekst
      await savePlace(fields);
      placeChanged = false;
      notify('Lagret');
    } catch (err) {
      console.error(err);
      showError('s-feil', `Ble ikke lagret. ${saveError(err)}`);
    }
  });
});

/* ---------- Bord ---------- */

const COUNT_KEY = `smaksync_bord_${restaurantId}`;
const stored = () => { try { return localStorage.getItem(COUNT_KEY); } catch { return null; } };
$('antall-bord').value = stored() || '10';
$('antall-bord').addEventListener('input', () => {
  try { localStorage.setItem(COUNT_KEY, $('antall-bord').value); } catch { /* antallet gjelder da bare nå */ }
  renderTables();
});

function renderTables() {
  const count = Math.min(200, Math.max(0, parseInt($('antall-bord').value, 10) || 0));
  const list = [['Inngang og bar', ''], ...Array.from({ length: count }, (_, i) => [`Bord ${i + 1}`, `&bord=${i + 1}`])];
  $('bordliste').replaceChildren(...list.map(([name, extra]) => tableRow(name, pageUrl('meny', restaurantId, extra))));
}

function tableRow(name, url) {
  const box = el('div', { className: 'qr', hidden: true });
  const show = el('button', {
    type: 'button', className: 'tekstknapp', 'aria-expanded': 'false', 'aria-label': `QR-kode for ${name}`,
    onclick: () => {
      box.hidden = !box.hidden;
      show.setAttribute('aria-expanded', String(!box.hidden));
      if (!box.childElementCount) box.append(...qrImage(name, url));
    }
  }, 'QR-kode');
  return el(
    'div', { className: 'rad bordrad' }, el('strong', {}, name),
    el('div', { className: 'lenker' }, show, el('button', { type: 'button', className: 'tekstknapp', 'aria-label': `Kopier lenken til ${name}`, onclick: () => copy(url, `Lenken til ${name} er kopiert`) }, 'Kopier lenke')),
    box
  );
}

/** QR-koden lages her på siden, så lenken sendes ikke til noen andre. */
function qrImage(name, url) {
  const qr = qrcode(0, 'M');
  qr.addData(url);
  qr.make();
  const svg = qr.createSvgTag({ cellSize: 8, margin: 32, scalable: true });
  const picture = el('div', { innerHTML: svg });
  const file = URL.createObjectURL(new Blob([svg.replace('<svg ', '<svg width="1000" height="1000" ')], { type: 'image/svg+xml' }));
  return [picture, el('a', { className: 'tekstknapp', href: file, download: `qr-${name.toLowerCase().replace(/\s+/g, '-')}.svg` }, 'Last ned til utskrift')];
}

start();
