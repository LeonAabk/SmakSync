import { STEDER } from './menyer.js';

const $ = (id) => document.getElementById(id);

function lag(tag, attrs = {}, ...barn) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'onclick') el.addEventListener('click', v);
    else if (v !== undefined) el.setAttribute(k, v);
  }
  el.append(...barn.filter((b) => b !== undefined && b !== ''));
  return el;
}

/* ---------- Eksempelmenyen og bryterne ---------- */

let valgt = 0;
let engelsk = false;
const utsolgt = STEDER.map((s) => s.retter.map((r) => !!r.utsolgt));

const stedKnapper = STEDER.map((sted, i) =>
  lag('button', { type: 'button', onclick: () => velgSted(i) }, sted.type)
);
$('steder').append(...stedKnapper);

$('sprak').addEventListener('click', () => {
  engelsk = !engelsk;
  tegnMeny();
});

function velgSted(i) {
  valgt = i;
  tegnMeny();
  tegnBrytere();
}

function tegnMeny() {
  const sted = STEDER[valgt];
  const l = engelsk ? 1 : 0;

  stedKnapper.forEach((k, i) => k.setAttribute('aria-pressed', String(i === valgt)));
  $('meny').className = `meny ${sted.klasse}`;
  $('meny').lang = engelsk ? 'en' : 'no';
  $('meny-navn').textContent = sted.navn;
  $('meny-om').textContent = sted.om[l];
  $('sprak').textContent = engelsk ? 'Norsk' : 'English';
  $('sprak').lang = engelsk ? 'no' : 'en';

  $('retter').replaceChildren(
    ...sted.retter.map((rett, i) => {
      const borte = utsolgt[valgt][i];
      const tom = engelsk ? 'Sold out' : 'Utsolgt';
      return lag(
        'li',
        { class: borte ? 'borte' : undefined },
        lag(
          'div',
          {},
          lag('p', { class: 'rett' }, rett.navn[l]),
          lag('p', { class: 'svak' }, rett.om[l]),
          rett.allergener ? lag('p', { class: 'svak' }, `${engelsk ? 'Contains' : 'Allergener'}: ${rett.allergener[l]}`) : ''
        ),
        lag('p', { class: 'pris' }, borte ? tom : `${rett.pris}\u00a0kr`)
      );
    })
  );
  tegnStatus();
}

function tegnStatus() {
  const sted = STEDER[valgt];
  const navn = sted.retter.filter((_, i) => utsolgt[valgt][i]).map((r) => r.navn[0]);
  const liste = navn.length > 1 ? `${navn.slice(0, -1).join(', ')} og ${navn.at(-1)}` : navn[0];
  $('status').textContent = `${sted.navn}: ${navn.length ? `${liste} er utsolgt.` : 'alt kan bestilles.'}`;
}

function tegnBrytere() {
  $('brytere').replaceChildren(
    ...STEDER[valgt].retter.map((rett, i) => {
      const ord = lag('span', { class: 'ord' });
      const bryter = lag(
        'button',
        { type: 'button', role: 'switch', 'aria-label': `${rett.navn[0]} kan bestilles`, onclick: () => { utsolgt[valgt][i] = !utsolgt[valgt][i]; vis(); tegnMeny(); } },
        ord,
        lag('span', { class: 'spor', 'aria-hidden': 'true' })
      );
      const vis = () => {
        bryter.setAttribute('aria-checked', String(!utsolgt[valgt][i]));
        ord.textContent = utsolgt[valgt][i] ? 'Utsolgt' : 'Kan bestilles';
      };
      vis();
      return lag('li', {}, lag('div', {}, lag('p', { class: 'rett' }, rett.navn[0]), lag('p', { class: 'svak' }, `${rett.pris}\u00a0kr`)), bryter);
    })
  );
}

tegnMeny();
tegnBrytere();

/* ---------- Meld interesse ---------- */

// Offentlig web-konfigurasjon. Tilgangen styres av firestore.rules.
const INQUIRIES_URL =
  'https://firestore.googleapis.com/v1/projects/smaksync/databases/(default)/documents/inquiries?key=AIzaSyBqhHxR2alXm667KkJSJ8eiLxzsOLZui9U';

const skjema = $('skjema');
const feil = $('skjema-feil');
const send = $('skjema-send');

function visFeil(tekst) {
  feil.textContent = tekst;
  feil.hidden = !tekst;
}

function visTakk() {
  skjema.hidden = true;
  $('takk').hidden = false;
  $('takk').focus();
}

skjema.addEventListener('submit', async (e) => {
  e.preventDefault();
  visFeil('');

  // Feltet er skjult for mennesker, så bare roboter fyller det ut.
  if ($('nettsted').value) return visTakk();

  const sted = $('sted').value.trim();
  const epost = $('epost').value.trim();
  const melding = $('melding').value.trim();
  if (!sted) {
    $('sted').focus();
    return visFeil('Skriv navnet på stedet.');
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(epost)) {
    $('epost').focus();
    return visFeil('Skriv en gyldig e-postadresse.');
  }

  send.disabled = true;
  send.textContent = 'Sender …';
  try {
    const tekst = (v) => ({ stringValue: v });
    const svar = await fetch(INQUIRIES_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          restaurant_name: tekst(sted),
          email: tekst(epost),
          message: tekst(melding),
          topic: tekst('interesse'),
          topic_label: tekst('Meldt interesse'),
          created_at: tekst(new Date().toISOString()),
          status: tekst('ny'),
          source: tekst('SmakSync-forsiden')
        }
      })
    });
    if (!svar.ok) throw new Error(`Firestore svarte ${svar.status}`);
    skjema.reset();
    visTakk();
  } catch (err) {
    console.error('Henvendelsen ble ikke lagret:', err);
    visFeil('Vi fikk ikke lagret svaret ditt. Prøv igjen, eller skriv til aabakstudio@gmail.com.');
  } finally {
    send.disabled = false;
    send.textContent = 'Meld interesse';
  }
});
