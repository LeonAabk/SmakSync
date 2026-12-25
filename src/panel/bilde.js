// Gjør et bilde fra mobilen så lite at det kan ligge rett i Firestore (et dokument kan være 1 MB).
// Da trengs ingen egen lagringstjeneste.

export const IMAGE_KINDS = {
  logo: { side: 320, bytes: 45_000, transparent: true },
  topp: { side: 1400, bytes: 170_000 },
  rett: { side: 800, bytes: 70_000 }
};

const load = (file) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Bildet kunne ikke leses. Prøv et bilde i JPG eller PNG.')); };
    img.src = url;
  });

const encode = (canvas, type, quality) => new Promise((resolve) => canvas.toBlob(resolve, type, quality));

const toDataUrl = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Bildet kunne ikke leses.'));
    reader.readAsDataURL(blob);
  });

export async function shrinkImage(file, kind) {
  const { side, bytes, transparent } = IMAGE_KINDS[kind];
  const img = await load(file);
  let scale = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight));
  if (!img.naturalWidth) throw new Error('Bildet kunne ikke leses. Prøv et bilde i JPG eller PNG.');

  for (let round = 0; round < 6; round++, scale *= 0.8) {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.82, 0.7, 0.55]) {
      let blob = await encode(canvas, 'image/webp', quality);
      if (blob?.type !== 'image/webp') {
        // Safari lager ikke webp. Logoer kan ha gjennomsiktig bakgrunn, og den tåler bare png.
        blob = await encode(canvas, transparent ? 'image/png' : 'image/jpeg', quality);
      }
      if (blob && blob.size <= bytes) return toDataUrl(blob);
      if (blob?.type === 'image/png') break; // kvalitet betyr ikke noe for png
    }
  }
  throw new Error('Bildet er for stort. Prøv et annet.');
}
