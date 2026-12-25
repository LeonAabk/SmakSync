// Superpanelet: superadmin.html. Bare for Leon, som logger inn med Google.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { getFirestore, collection, deleteDoc, deleteField, doc, getCountFromServer, getDoc, getDocs, onSnapshot, serverTimestamp, setDoc, updateDoc, writeBatch } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { GoogleAuthProvider, createUserWithEmailAndPassword, getAuth, inMemoryPersistence, initializeAuth, onAuthStateChanged, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import { FIREBASE_CONFIG } from '../firebase.js';
import { DEFAULT_CATEGORIES, SAMPLE_DISHES } from './eksempel.js';
import { $, busy, copy, el, notify, pageUrl, text } from './felles.js';
import { createCode, credentialsFor, isAdmin, loginError, saveError } from './tilgang.js';

const app = initializeApp(FIREBASE_CONFIG);
const db = getFirestore(app);
const auth = getAuth(app);
// Nye eierkontoer lages i en egen app, ellers ville Leon blitt logget ut
const codeAuth = initializeAuth(initializeApp(FIREBASE_CONFIG, 'ny-eierkode'), { persistence: inMemoryPersistence });

// Rydder etter eldre utgaver av panelet
for (const key of ['smaksync_firestore_restaurants', 'smaksync_superadmin_master_hash', 'smaksync_superadmin_master_pin', 'smaksync_pricing_inquiries', 'smaksync_firebase_config']) {
  try { localStorage.removeItem(key); } catch { /* ingen lagring, ingenting å rydde */ }
}

let stops = [];
let places = null;
let access = new Map(); // id → { date, code }
let inquiries = null;
const counts = new Map();
let openCode = null; // stedet der koden vises
let makingCode = false;
let codeError = '';

/* ---------- Innlogging ---------- */

function showError(id, message) {
  $(id).textContent = message;
  $(id).hidden = !message;
}

onAuthStateChanged(auth, (user) => {
  const allowed = isAdmin(user);
  $('innlogging').hidden = allowed;
  $('superpanel').hidden = !allowed;
  stops.forEach((stop) => stop());
  stops = [];
  places = null;
  inquiries = null;
  access = new Map();
  openCode = null;
  $('steder').replaceChildren();
  $('henvendelser').replaceChildren();
  showError('innlogging-feil', user && !allowed ? `Kontoen ${user.email || ''} har ikke tilgang. Velg en annen konto.` : '');
  if (allowed) listen();
});

$('logg-inn').addEventListener('click', async () => {
  showError('innlogging-feil', '');
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await signInWithPopup(auth, provider);
  } catch (err) {
    if (['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(err.code)) return;
    console.error(err);
    showError('innlogging-feil', loginError(err));
  }
});
$('logg-ut').addEventListener('click', () => signOut(auth));

/* ---------- Data ---------- */

function listen() {
  const failed = (id, what) => (err) => {
    console.error(err);
    $(id).hidden = false;
    $(id).textContent = `Fikk ikke hentet ${what}. ${saveError(err)}`;
  };
  stops = [
    onSnapshot(collection(db, 'restaurants'), (snap) => {
      places = snap.docs.map((d) => ({ id: d.id, name: text(d.data().name) || d.id })).sort((a, b) => a.name.localeCompare(b.name, 'nb'));
      removeOldPins(snap);
      renderPlaces();
      places.forEach(countDishes);
    }, failed('steder-status', 'restaurantene')),
    onSnapshot(collection(db, 'restaurant_access'), (snap) => {
      access = new Map(snap.docs.map((d) => {
        const v = d.data({ serverTimestamps: 'estimate' });
        return [d.id, { date: v.created_at?.toDate?.() || null, code: text(v.code) }];
      }));
      renderPlaces();
    }, failed('steder-status', 'kodene')),
    onSnapshot(collection(db, 'inquiries'), (snap) => {
      inquiries = snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      renderInquiries();
    }, failed('henvendelser-status', 'henvendelsene'))
  ];
}

const dishesOf = (id) => collection(db, 'restaurants', id, 'menu_items');

async function countDishes({ id }) {
  try {
    counts.set(id, (await getCountFromServer(dishesOf(id))).data().count);
    renderPlaces();
  } catch (err) {
    console.warn('Fikk ikke talt rettene:', id, err);
  }
}

/** PIN-kodene fra før lå lesbart i databasen. */
async function removeOldPins(snap) {
  for (const d of snap.docs) {
    if (!('pin' in d.data()) && !('pin_hash' in d.data())) continue;
    await updateDoc(d.ref, { pin: deleteField(), pin_hash: deleteField() }).catch((err) => console.error('Gammel PIN ble ikke fjernet:', d.id, err));
  }
}

/* ---------- Restauranter ---------- */

function status(place) {
  if (!access.has(place.id)) return el('p', { className: 'mangler' }, 'Eieren mangler kode');
  const { date } = access.get(place.id);
  const dishes = counts.has(place.id) ? `${counts.get(place.id)} ${counts.get(place.id) === 1 ? 'rett' : 'retter'}, ` : '';
  const made = `kode laget ${date ? date.toLocaleDateString('nb-NO', { day: 'numeric', month: 'long', year: 'numeric' }) : 'nå'}`;
  return el('p', { className: 'svak' }, dishes ? dishes + made : made[0].toUpperCase() + made.slice(1));
}

function renderPlaces() {
  if (!places) return;
  $('steder-status').hidden = places.length > 0;
  $('steder-status').textContent = 'Ingen restauranter ennå.';
  const focused = document.activeElement?.dataset?.kode;
  $('steder').replaceChildren(...places.map(placeRow));
  if (focused) document.querySelector(`[data-kode="${CSS.escape(focused)}"]`)?.focus();
}

function placeRow(place) {
  const { id, name } = place;
  // De første kodene ble ikke lagret og kan bare byttes
  const known = !!access.get(id)?.code;
  const label = known ? 'Vis kode' : access.has(id) ? 'Ny kode' : 'Lag kode';
  return el(
    'article', { className: 'post' },
    el(
      'div', { className: 'linje' },
      el('div', {}, el('h3', {}, name), status(place)),
      el(
        'div', { className: 'handlinger' },
        el('button', { type: 'button', className: 'tekstknapp', 'data-kode': id, 'aria-label': `${label} til ${name}`, onclick: () => (known ? showCode(id) : askForCode(place)) }, label),
        el('a', { className: 'tekstknapp', href: pageUrl('admin', id), target: '_blank', rel: 'noopener', 'aria-label': `Panelet til ${name}` }, 'Panelet'),
        el('a', { className: 'tekstknapp', href: pageUrl('meny', id), target: '_blank', rel: 'noopener', 'aria-label': `Menyen til ${name}` }, 'Menyen'),
        el('button', { type: 'button', className: 'tekstknapp fare', 'aria-label': `Slett ${name}`, onclick: () => remove(place) }, 'Slett')
      )
    ),
    openCode === id && codeBox(place)
  );
}

function codeBox(place) {
  const { id, name } = place;
  const close = el('button', { type: 'button', className: 'tekstknapp', onclick: () => { openCode = null; renderPlaces(); } }, 'Lukk');
  if (codeError) return el('div', { className: 'boks' }, el('p', { role: 'status' }, codeError), el('div', { className: 'knapperad' }, close));
  const code = access.get(id)?.code;
  if (makingCode || !code) return el('div', { className: 'boks' }, el('p', { role: 'status' }, 'Lager kode …'));
  return el(
    'div', { className: 'boks' },
    el('p', {}, el('strong', {}, `Koden til ${name}`)),
    el('p', { className: 'eierkode' }, code),
    el('p', { className: 'svak' }, 'Bare du kan se koden her. Lag en ny hvis noen som ikke skal ha den, har fått tak i den.'),
    el('div', { className: 'knapperad' },
      el('button', { type: 'button', className: 'knapp sterk', onclick: () => copy(ownerMessage(id, name, code), 'Meldingen er kopiert') }, 'Kopier melding til eieren'),
      el('button', { type: 'button', className: 'tekstknapp', onclick: () => askForCode(place) }, 'Lag ny kode'),
      close)
  );
}

const ownerMessage = (id, name, code) => `Hei! Her er innloggingen til menyen for ${name}.

Panelet der du endrer menyen:
${pageUrl('admin', id)}

Koden din:
${code}

Menyen slik gjestene ser den:
${pageUrl('meny', id)}

Ta vare på koden, og del den bare med dem som skal kunne endre menyen.`;

function showCode(id) {
  openCode = openCode === id ? null : id;
  codeError = '';
  renderPlaces();
}

function askForCode(place) {
  if (access.has(place.id) && !confirm(`Lage ny kode til ${place.name}? Den gamle slutter å virke med en gang.`)) return;
  return giveNewCode(place.id);
}

/** Lager en ny konto med koden og gir den, og bare den, tilgang til restauranten. */
async function giveNewCode(id) {
  openCode = id;
  codeError = '';
  makingCode = true;
  renderPlaces();
  try {
    const code = createCode();
    const { email, password } = await credentialsFor(id, code);
    const { user } = await createUserWithEmailAndPassword(codeAuth, email, password);
    await setDoc(doc(db, 'restaurant_access', id), { uid: user.uid, code, created_at: serverTimestamp() });
    await signOut(codeAuth);
  } catch (err) {
    console.error('Kunne ikke lage kode:', err);
    codeError = String(err.code).startsWith('auth/')
      ? loginError(err)
      : 'Koden ble ikke lagret. Sjekk at reglene i firestore.rules er publisert i Firebase.';
  }
  makingCode = false;
  renderPlaces();
}

async function remove({ id, name }) {
  if (prompt(`Dette sletter ${name}, alle rettene og koden til eieren. Det kan ikke angres.\n\nSkriv navnet på stedet for å slette:`)?.trim() !== name) return;
  try {
    await deleteDoc(doc(db, 'restaurant_access', id));
    const { docs } = await getDocs(dishesOf(id));
    for (let i = 0; i < docs.length; i += 400) {
      const batch = writeBatch(db);
      docs.slice(i, i + 400).forEach((d) => batch.delete(d.ref));
      await batch.commit();
    }
    await deleteDoc(doc(db, 'restaurants', id));
    notify(`${name} er slettet`);
  } catch (err) {
    notify(`Ble ikke slettet. ${saveError(err)}`, true);
  }
}

/* ---------- Ny restaurant ---------- */

const slug = (name) =>
  name.toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').slice(0, 60).replace(/^_+|_+$/g, '');

function toggleNew(show) {
  $('ny-boks').hidden = !show;
  $('ny-knapp').setAttribute('aria-expanded', String(show));
  $('ny-knapp').textContent = show ? 'Avbryt' : 'Ny restaurant';
  if (show) $('ny-navn').focus();
  else $('ny-skjema').reset();
  $('ny-id').textContent = '…';
  showError('ny-feil', '');
}
$('ny-knapp').addEventListener('click', () => toggleNew($('ny-boks').hidden));
$('ny-navn').addEventListener('input', () => { $('ny-id').textContent = slug($('ny-navn').value) || '…'; });

$('ny-skjema').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = $('ny-navn').value.trim();
  const id = slug(name);
  if (!id) { $('ny-navn').focus(); return showError('ny-feil', 'Skriv navnet på stedet.'); }
  showError('ny-feil', '');
  await busy($('ny-opprett'), 'Oppretter …', async () => {
    try {
      const ref = doc(db, 'restaurants', id);
      if ((await getDoc(ref)).exists()) return showError('ny-feil', `Adressen ${id} er i bruk. Legg til for eksempel byen i navnet, så kan du endre det etterpå.`);
      const created_at = new Date().toISOString();
      await setDoc(ref, { name, categories: DEFAULT_CATEGORIES, accent_color: 'emerald', theme_mode: 'skog liste sma vanlig', font_family: 'jakarta', currency: 'kr', created_at });
      if ($('ny-eksempel').checked) {
        const batch = writeBatch(db);
        SAMPLE_DISHES.forEach((dish) => batch.set(doc(dishesOf(id)), { ...dish, created_at }));
        await batch.commit();
      }
      toggleNew(false);
      countDishes({ id });
      await giveNewCode(id);
      document.querySelector('.eierkode')?.scrollIntoView({ block: 'center' });
    } catch (err) {
      console.error(err);
      showError('ny-feil', `Ble ikke opprettet. ${saveError(err)}`);
    }
  });
});

/* ---------- Henvendelser ---------- */

function when(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('nb-NO', { day: 'numeric', month: 'long', ...(date.getFullYear() !== new Date().getFullYear() && { year: 'numeric' }) });
}

function renderInquiries() {
  $('henvendelser-status').hidden = inquiries.length > 0;
  $('henvendelser-status').textContent = 'Ingen henvendelser ennå.';
  $('henvendelser').replaceChildren(...inquiries.map(inquiryRow));
}

function inquiryRow(q) {
  const answered = q.status === 'besvart';
  const name = text(q.restaurant_name) || 'Uten navn';
  const email = text(q.email);
  const change = async (job) => {
    try { await job(); } catch (err) { notify(`Ble ikke lagret. ${saveError(err)}`, true); }
  };
  const subject = encodeURIComponent(`SmakSync til ${name}`);
  const body = encodeURIComponent(`Hei${text(q.contact_person) ? ` ${text(q.contact_person)}` : ''}!\n\nTakk for henvendelsen om SmakSync til ${name}.\n\n\n\nHilsen Leon Aabak\nAabakstudio`);
  const ref = doc(db, 'inquiries', q.id);
  return el(
    'article', { className: `post${answered ? ' besvart' : ''}` },
    el(
      'div', { className: 'linje' },
      el('div', {}, el('h3', {}, name),
        el('p', { className: 'svak melding' }, [when(q.created_at), text(q.contact_person), email, text(q.phone)].filter(Boolean).join(', ')),
        text(q.message) && el('p', { className: 'melding' }, text(q.message))),
      el('div', { className: 'handlinger' },
        email && el('a', { className: 'knapp', href: `mailto:${encodeURIComponent(email)}?subject=${subject}&body=${body}` }, 'Svar på e-post'),
        el('button', { type: 'button', className: 'tekstknapp', onclick: () => change(() => updateDoc(ref, { status: answered ? 'ny' : 'besvart' })) }, answered ? 'Merk som ubesvart' : 'Merk som besvart'),
        el('button', { type: 'button', className: 'tekstknapp fare', 'aria-label': `Slett henvendelsen fra ${name}`, onclick: () => confirm(`Slette henvendelsen fra ${name}?`) && change(() => deleteDoc(ref)) }, 'Slett'))
    )
  );
}
