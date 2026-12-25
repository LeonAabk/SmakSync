// Småting begge panelene bruker
export const $ = (id) => document.getElementById(id);
export const text = (v) => (typeof v === 'string' ? v.trim() : '');

/** Lager et element. Tekst settes alltid som tekst, aldri som HTML. */
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined) continue;
    if (k.includes('-') || k === 'role') node.setAttribute(k, v);
    else node[k] = v;
  }
  node.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return node;
}

let timer;
/** Kort beskjed nederst på skjermen. Feil blir stående til den lukkes av neste beskjed. */
export function notify(message, isError = false) {
  const box = $('beskjed');
  clearTimeout(timer);
  box.textContent = message;
  box.classList.toggle('feilet', isError);
  box.hidden = !message;
  if (message) timer = setTimeout(() => { box.hidden = true; }, isError ? 9000 : 3000);
}

export async function copy(value, message = 'Kopiert') {
  try {
    await navigator.clipboard.writeText(value);
    notify(message);
  } catch {
    prompt('Kopier teksten her:', value);
  }
}

/** Slår av knappen mens noe lagres, så samme trykk ikke sendes to ganger. */
export async function busy(button, label, job) {
  const before = button.textContent;
  button.disabled = true;
  button.textContent = label;
  try {
    return await job();
  } finally {
    button.disabled = false;
    button.textContent = before;
  }
}

export const pageUrl = (page, id, extra = '') => new URL(`${page}.html?id=${encodeURIComponent(id)}${extra}`, location.href).href;
