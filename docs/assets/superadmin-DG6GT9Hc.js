import"./modulepreload-polyfill-BnyTyFZV.js";import{initializeApp as g}from"https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";import{addDoc as t,collection as n,deleteDoc as r,deleteField as i,doc as y,getDoc as S,getDocs as s,getFirestore as b,onSnapshot as l,serverTimestamp as u,setDoc as d,updateDoc as f}from"https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";import{GoogleAuthProvider as p,createUserWithEmailAndPassword as m,getAuth as ee,inMemoryPersistence as te,initializeAuth as h,onAuthStateChanged as e,signInWithPopup as _,signOut as v}from"https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";import{a,c,i as x,n as ne,o,r as C,t as w}from"./tilgang-DrN4XPns.js";var T={apiKey:`AIzaSyBqhHxR2alXm667KkJSJ8eiLxzsOLZui9U`,authDomain:`smaksync.firebaseapp.com`,projectId:`smaksync`,storageBucket:`smaksync.firebasestorage.app`,messagingSenderId:`247220233955`,appId:`1:247220233955:web:4dd3a6269394575f2347d6`,measurementId:`G-9XXCYSG5C2`};try{let e=localStorage.getItem(`smaksync_firebase_config`);e&&(T=JSON.parse(e))}catch(e){console.warn(`Kunne ikke hente lagret config`,e)}var E=null,D=null,O=null,k=!1;if(T.apiKey&&T.apiKey!==`DIN_API_KEY`)try{let e=g(T);E=b(e),D=ee(e),O=h(g(T,`ny-eierkode`),{persistence:te}),k=!0,console.log(`✓ Firebase Firestore tilkoblet live:`,T.projectId),A(!0,T.projectId)}catch(e){console.error(`Feil ved initialisering av Firebase:`,e),A(!1,`Tilkoblingsfeil`)}else console.info(`Firebase kjører i interaktiv demomodus inntil reelle API-nøkler er satt inn.`),A(!1,`Demo / Sett inn config`);function A(e,t){let n=document.getElementById(`backend-status-badge`),r=document.getElementById(`backend-status-text`),i=document.getElementById(`stat-db-mode`);n&&r&&(e?(n.className=`inline-flex items-center gap-1.5 rounded-full bg-accent-50 border border-accent-200 px-2 py-0.5 text-[11px] font-semibold text-accent-700`,r.innerText=`Firestore Live: ${t}`,i&&(i.innerText=`Firestore (${t})`)):(n.className=`inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[11px] font-semibold text-amber-700`,r.innerText=t,i&&(i.innerText=`Firestore v9 (Demo / Klar)`)))}var re=[{name:`Truffle & Dry-Aged Burger`,name_en:`Truffle & Dry-Aged Burger`,description:`200g kvernet norsk storfe, trøffelmajones, lagret cheddar og smørstekt brioche.`,description_en:`200g minced Norwegian beef, truffle mayonnaise, aged cheddar cheese and butter-toasted brioche bun.`,price:225,category:`Hovedrett`,badge:`bestseller`,portion_info:`200g`,image_url:`https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80`,allergens:`Gluten (hvete), Melk, Egg`,sold_out:!1},{name:`Pannestekt Kveite`,name_en:`Pan-Seared Halibut`,description:`Bresert purreløk, ramsløkolje og champagne beurre blanc.`,description_en:`Braised leeks, wild ramson garlic oil and champagne beurre blanc.`,price:365,category:`Hovedrett`,badge:`special`,portion_info:`220g kveitefilet`,image_url:`https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&q=80`,allergens:`Fisk, Melk, Sulfitt`,sold_out:!1},{name:`Villkveite Ceviche`,name_en:`Wild Halibut Ceviche`,description:`Tindved, sjalottløk, koriander og sprø jordskokkchips.`,description_en:`Arctic sea buckthorn, pickled shallots, fresh coriander and crispy sunchoke chips.`,price:175,category:`Forrett`,badge:`none`,portion_info:`Forrett`,image_url:`https://images.unsplash.com/photo-1539136788836-5699e78bfc75?w=400&q=80`,allergens:`Fisk`,sold_out:!1},{name:`Multer & Røros-is`,name_en:`Arctic Cloudberries & Røros Ice Cream`,description:`Villmulter, karamellisert hvit sjokolade og tindvedsirup.`,description_en:`Wild handpicked cloudberries, caramelized white chocolate crumble and sea buckthorn syrup.`,price:165,category:`Desserter`,badge:`new`,portion_info:`Dessert`,image_url:`https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80`,allergens:`Melk, Soya`,sold_out:!1},{name:`Nøgne Ø IPA (0.33l)`,name_en:`Nøgne Ø IPA (0.33l)`,description:`Klassisk håndverks-IPA med rik humleprofil og frisk sitrus.`,description_en:`Classic Norwegian craft IPA with generous hop profile and vibrant citrus notes.`,price:115,category:`Drikke`,badge:`none`,portion_info:`0.33l`,image_url:``,allergens:`Gluten (bygg)`,sold_out:!1}];[`smaksync_firestore_restaurants`,`smaksync_superadmin_master_hash`,`smaksync_superadmin_master_pin`].forEach(e=>localStorage.removeItem(e));var j=[],M=``,N=new Map,P=new Map,F=null,I=null,L=null,R=!1;function z(e){let t=document.getElementById(`superadmin-pin-error`);t.innerText=e,t.classList.toggle(`hidden`,!e)}async function ie(e){let t=w(),{email:n,password:r}=await ne(e,t),{user:i}=await m(O,n,r);return await d(y(E,`restaurant_access`,e),{uid:i.uid,created_at:u()}),await v(O),N.set(e,t),t}async function ae(e){for(let t of e.docs){let e=t.data();if(`pin`in e||`pin_hash`in e)try{await f(t.ref,{pin:i(),pin_hash:i()})}catch(e){console.error(`Kunne ikke fjerne gammel PIN for`,t.id,e)}}}function B(){j=[],V()}function V(){let e=document.getElementById(`restaurants-table-body`);if(!e)return;let t=document.getElementById(`stat-total-restaurants`),n=document.getElementById(`stat-total-nfc`);t&&(t.innerText=j.length),n&&(n.innerText=j.length*15);let r=j.filter(e=>{if(!M)return!0;let t=M.toLowerCase();return e.name.toLowerCase().includes(t)||e.id.toLowerCase().includes(t)});if(r.length===0){e.innerHTML=`
            <tr>
              <td colspan="5" class="py-8 text-center text-xs text-zinc-500">
                ${M?`Ingen restauranter matchet "${C(M)}".`:`Ingen restauranter opprettet ennå. Bruk skjemaet til venstre for å opprette din første!`}
              </td>
            </tr>
          `;return}let i=window.location.origin+window.location.pathname.replace(`superadmin.html`,``);e.innerHTML=r.map(e=>{let t=`${i}admin.html?id=${encodeURIComponent(e.id)}`,n=`${i}meny.html?id=${encodeURIComponent(e.id)}`,r=P.get(e.id);return`
            <tr class="hover:bg-zinc-50/80 transition-colors group">
              <!-- Restaurant & Slug -->
              <td class="py-3 px-3.5">
                <div class="font-bold text-zinc-950 text-sm flex items-center gap-2">
                  <span>${C(e.name)}</span>
                </div>
                <div class="flex items-center gap-1.5 mt-0.5">
                  <span class="text-[10px] uppercase font-mono text-zinc-400">ID:</span>
                  <code class="text-xs font-mono font-semibold text-accent-700 bg-accent-50 px-1.5 py-0.2 rounded border border-accent-200">${C(e.id)}</code>
                </div>
              </td>

              <!-- Kode til eier -->
              <td class="py-3 px-3 whitespace-nowrap">
                <span class="block text-xs ${P.has(e.id)?`text-zinc-700`:`text-rose-700 font-semibold`}">
                  ${P.has(e.id)?`Laget ${r?r.toLocaleDateString(`no-NO`):`nå`}`:`Mangler kode`}
                </span>
                <button
                  type="button"
                  onclick="openCodeModal(${a(e.id)})"
                  class="text-xs font-semibold text-zinc-900 underline py-1"
                >
                  Lag ny kode
                </button>
              </td>

              <!-- Retter -->
              <td class="py-3 px-3">
                <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-zinc-100 text-zinc-800 border border-zinc-200">
                  ${e.itemCount||0} retter
                </span>
              </td>

              <!-- Kopier-knapper -->
              <td class="py-3 px-3.5 space-y-1">
                <div class="flex flex-wrap items-center gap-1.5">
                  <button
                    onclick="copyManagerPack(${a(e.id)})"
                    class="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-semibold transition-colors shadow-2xs"
                    title="Kopier melding med lenke og kode til eieren"
                  >
                    <svg class="h-3.5 w-3.5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/>
                    </svg>
                    <span>Kopier Sjefs-pakke</span>
                  </button>

                  <button
                    onclick="copyToClipboard(${a(`${t}`)}, ${a(`Admin-lenke kopiert for ${e.name}!`)})"
                    class="inline-flex items-center gap-1 px-2 py-1 rounded border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-700 text-xs font-medium transition-colors shadow-2xs"
                    title="Kopier ren lenke for restaurantens kontrollpanel"
                  >
                    <svg class="h-3 w-3 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/>
                    </svg>
                    <span>Kopier lenke</span>
                  </button>

                  <button
                    onclick="copyToClipboard(${a(`${n}`)}, ${a(`NFC-menylenke kopiert for ${e.name}!`)})"
                    class="inline-flex items-center gap-1 px-2 py-1 rounded border border-accent-300 bg-accent-50 hover:bg-accent-100 text-accent-800 text-xs font-medium transition-colors shadow-2xs"
                    title="Kopier lenke for NFC-brikker og QR-koder på bordene"
                  >
                    <svg class="h-3 w-3 text-accent-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
                    </svg>
                    <span>NFC</span>
                  </button>

                  <button
                    onclick="copyToClipboard(${a(`${n}&lang=en`)}, ${a(`Engelsk menylenke kopiert for ${e.name}!`)})"
                    class="inline-flex items-center gap-1 px-1.5 py-1 rounded border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-700 text-xs font-medium transition-colors shadow-2xs"
                    title="Kopier engelsk menylenke for internasjonale gjester / NFC"
                  >
                    <span>🇬🇧 EN</span>
                  </button>
                </div>
              </td>

              <!-- Handlinger -->
              <td class="py-3 px-3.5 text-right space-x-1.5 whitespace-nowrap">
                <button
                  type="button"
                  onclick="openRestaurantAdmin(${a(e.id)})"
                  class="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold transition-colors"
                  title="Åpne kontrollpanelet autorisert som superadmin"
                >
                  <span>Åpne Admin</span>
                  <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                  </svg>
                </button>
                <a
                  href="${n}"
                  target="_blank"
                  class="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-800 text-xs font-semibold transition-colors"
                  title="Åpne meny på norsk"
                >
                  <span>🇳🇴 Meny</span>
                  <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                  </svg>
                </a>
                <a
                  href="${n}&lang=en"
                  target="_blank"
                  class="inline-flex items-center gap-1 px-2 py-1 rounded border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-700 text-xs font-medium transition-colors"
                  title="Åpne meny på engelsk (for turister)"
                >
                  <span>🇬🇧 EN</span>
                </a>
                <button
                  onclick="deleteRestaurant(${a(e.id)})"
                  class="px-2 py-1 text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded border border-rose-200 transition-colors"
                  title="Slett denne restauranten"
                >
                  Slett
                </button>
              </td>
            </tr>
          `}).join(``)}function H(e,t){let n=document.createElement(`textarea`);n.value=e,document.body.appendChild(n),n.select(),document.execCommand(`copy`),document.body.removeChild(n),U(t||`✓ Lenke kopiert til utklippstavlen!`)}function U(e){let t=document.getElementById(`toast-message`),n=document.getElementById(`toast-text`);t&&n&&(n.innerText=e,t.classList.remove(`hidden`),clearTimeout(window.toastTimer),window.toastTimer=setTimeout(()=>{t.classList.add(`hidden`)},3500))}window.handleSuperadminLogin=async function(){if(!D)return z(`Fikk ikke kontakt med Firebase. Last siden på nytt.`);z(``);try{let e=new p;e.setCustomParameters({prompt:`select_account`}),await _(D,e)}catch(e){e.code!==`auth/popup-closed-by-user`&&e.code!==`auth/cancelled-popup-request`&&(console.error(`Google-innlogging feilet:`,e),z(o(e)))}},window.handleSuperadminLogout=()=>v(D),window.handleCreateRestaurant=async function(e){e.preventDefault();let r=document.getElementById(`rest-name`),i=document.getElementById(`rest-slug`),s=document.getElementById(`rest-logo`),b=document.getElementById(`rest-seed-dishes`),l=document.getElementById(`submit-restaurant-btn`),u=r.value.trim(),f=i.value.trim().toLowerCase().replace(/[^a-z0-9_\-]/g,`_`),p=s.value.trim(),m=b?b.checked:!1;if(u&&f){l.disabled=!0,l.innerHTML=`
          <svg class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>Oppretter...</span>
        `;try{if(k&&E){let e=y(E,`restaurants`,f);if((await S(e)).exists()){alert(`Det finnes allerede en restaurant med ID-en «${f}». Velg en annen.`);return}if(await d(e,{name:u,logo_url:p,tagline_above:`Fine Dining & Vinbar`,tagline_below:`Sesongens råvarer og klassiske favoritter. Velkommen til bords.`,categories:[`Hovedrett`,`Forrett`,`Desserter`,`Drikke`],accent_color:`emerald`,theme_mode:`dark`,font_family:`jakarta`,currency:`kr`,created_at:new Date().toISOString()}),m){let e=n(E,`restaurants`,f,`menu_items`);for(let n of re)await t(e,{...n,created_at:new Date().toISOString()})}}U(`✓ ${u} er opprettet`),document.getElementById(`create-restaurant-form`).reset(),openCodeModal(f,u),await handleCreateCode()}catch(e){console.error(`Feil ved opprettelse av restaurant:`,e),alert(`Kunne ikke opprette restaurant: `+c(e))}finally{l.disabled=!1,l.innerHTML=`
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/>
            </svg>
            <span>Opprett i Firestore</span>
          `}}},window.autoGenerateSlug=function(e){let t=document.getElementById(`rest-slug`);t&&(t.value=e.toLowerCase().replace(/[æ]/g,`ae`).replace(/[ø]/g,`oe`).replace(/[å]/g,`aa`).replace(/[^a-z0-9]+/g,`_`).replace(/^_+|_+$/g,``))},window.copyToClipboard=function(e,t){navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e).then(()=>{U(t||`✓ Lenke kopiert til utklippstavlen!`)}).catch(()=>{H(e,t)}):H(e,t)},window.deleteRestaurant=async function(e){let t=j.find(t=>t.id===e),n=t?t.name:e;if(confirm(`Er du sikker på at du vil fjerne "${n}" (?id=${e})?`))try{k&&E&&(await r(y(E,`restaurant_access`,e)),await r(y(E,`restaurants`,e))),U(`✓ Restaurant "${n}" ble slettet.`)}catch(e){console.error(`Feil ved sletting:`,e),alert(`Kunne ikke slette restauranten: `+e.message)}},window.handleSearchRestaurants=function(e){M=e.target.value.trim(),V()},window.toggleFirebaseConfigModal=function(){document.getElementById(`firebase-modal`).classList.toggle(`hidden`)},window.saveCustomFirebaseConfig=function(){let e=document.getElementById(`custom-firebase-json`).value.trim();if(e)try{let t=JSON.parse(e);if(!t.apiKey||!t.projectId){alert(`Konfigurasjonen må inneholde minst apiKey og projectId.`);return}localStorage.setItem(`smaksync_firebase_config`,JSON.stringify(t)),alert(`Firebase konfigurasjon lagret! Siden laster på nytt for å koble til.`),window.location.reload()}catch(e){alert(`Ugyldig JSON-format: `+e.message)}},window.clearSavedFirebaseConfig=function(){localStorage.removeItem(`smaksync_firebase_config`),alert(`Egendefinert konfigurasjon fjernet. Tilbakestiller til standard.`),window.location.reload()};var W=null,G=``;window.openCodeModal=function(e,t){W=e,G=t||j.find(t=>t.id===e)?.name||e;let n=P.has(e);document.getElementById(`code-modal-title`).innerText=`Kode til ${G}`,document.getElementById(`code-modal-text`).innerText=n?`Den gamle koden slutter å virke med en gang. Eieren må logge inn på nytt med den nye.`:`Eieren bruker koden til å logge inn i sitt eget panel. Den åpner bare denne menyen.`,document.getElementById(`code-modal-confirm`).classList.remove(`hidden`),document.getElementById(`code-modal-result`).classList.add(`hidden`),document.getElementById(`code-modal-error`).classList.add(`hidden`),document.getElementById(`code-modal`).classList.remove(`hidden`),document.getElementById(`code-modal-create`).focus()},window.closeCodeModal=function(){document.getElementById(`code-modal`).classList.add(`hidden`),document.getElementById(`code-modal-code`).innerText=``},window.handleCreateCode=async function(){let e=document.getElementById(`code-modal-create`),t=document.getElementById(`code-modal-error`),n=W;e.disabled=!0,e.innerText=`Lager kode …`,t.classList.add(`hidden`);try{let e=await ie(n);document.getElementById(`code-modal-code`).innerText=e,document.getElementById(`code-modal-confirm`).classList.add(`hidden`),document.getElementById(`code-modal-result`).classList.remove(`hidden`)}catch(e){console.error(`Kunne ikke lage kode:`,e),t.innerText=String(e.code||``).startsWith(`auth/`)?o(e):`Koden ble ikke lagret. Sjekk at de nye databasereglene er publisert i Firebase.`,t.classList.remove(`hidden`)}finally{e.disabled=!1,e.innerText=`Lag ny kode`}},window.openRestaurantAdmin=function(e){window.open(K(`admin`,e),`_blank`)};var K=(e,t)=>new URL(`${e}.html?id=${encodeURIComponent(t)}`,window.location.href).href;window.copyManagerPack=function(e){let t=N.get(e);if(!t){openCodeModal(e);return}let n=j.find(t=>t.id===e)?.name||G||e,r=`Hei! Her er innloggingen til menyen for ${n}.

Panelet der du endrer menyen:
${K(`admin`,e)}

Koden din:
${t}

Menyen slik gjestene ser den:
${K(`meny`,e)}

Ta vare på koden, og del den bare med dem som skal kunne endre menyen.`;copyToClipboard(r,`✓ Meldingen til ${n} er kopiert`)},window.copyOpenCodePack=()=>copyManagerPack(W);var q=[],J=`alle`,Y=``,X=null;function Z(){q=[],$();let e=document.getElementById(`inquiries-table-body`);e&&(e.innerHTML=`<tr><td colspan="7" class="py-10 text-center text-sm text-rose-700">Kunne ikke hente henvendelsene. Last siden på nytt.</td></tr>`)}function Q(e){if(!e)return``;try{let t=new Date(e),n=new Date-t,r=Math.floor(n/6e4);return r<1?`Akkurat nå`:r<60?`${r} min siden`:Math.floor(r/60)<24?`I dag kl. ${t.toLocaleTimeString(`no-NO`,{hour:`2-digit`,minute:`2-digit`})}`:t.toLocaleDateString(`no-NO`,{day:`2-digit`,month:`short`})+` `+t.toLocaleTimeString(`no-NO`,{hour:`2-digit`,minute:`2-digit`})}catch{return e}}function $(){let e=document.getElementById(`inquiries-table-body`);if(!e)return;let t=q.length,n=q.filter(e=>e.status===`ny`).length,r=q.filter(e=>e.status===`besvart`).length,i=document.getElementById(`stat-total-inquiries`),y=document.getElementById(`stat-new-inquiries-label`),S=document.getElementById(`stat-inquiries-badge`),s=document.getElementById(`inquiries-counter-pill`);i&&(i.innerText=t),y&&(y.innerText=`${n} ubehandlet${n===1?``:`e`}`),S&&(S.className=n>0?`h-2 w-2 rounded-full bg-emerald-500 animate-pulse`:`h-2 w-2 rounded-full bg-zinc-300`),s&&(s.innerText=`${n} ny${n===1?``:`e`}`,s.className=n>0?`px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800`:`px-2 py-0.5 rounded-full text-xs font-medium bg-zinc-100 text-zinc-600`);let b=document.getElementById(`inq-count-alle`),l=document.getElementById(`inq-count-ny`),u=document.getElementById(`inq-count-besvart`);b&&(b.innerText=t),l&&(l.innerText=n),u&&(u.innerText=r);let d=q.filter(e=>{if(J===`ny`&&e.status!==`ny`||J===`besvart`&&e.status!==`besvart`)return!1;if(Y){let t=Y.toLowerCase(),n=(e.restaurant_name||``).toLowerCase().includes(t),r=(e.contact_person||``).toLowerCase().includes(t),i=(e.email||``).toLowerCase().includes(t),y=(e.phone||``).toLowerCase().includes(t),S=(e.message||``).toLowerCase().includes(t),s=(e.topic_label||``).toLowerCase().includes(t);if(!n&&!r&&!i&&!y&&!S&&!s)return!1}return!0});e.innerHTML=d.length===0?`
            <tr>
              <td colspan="7" class="py-10 text-center text-xs text-zinc-500">
                ${Y?`Ingen henvendelser matchet «${C(Y)}».`:J===`ny`?`Ingen nye ubehandlede henvendelser! Godt jobbet.`:`Ingen henvendelser registrert ennå.`}
              </td>
            </tr>
          `:d.map(e=>{let t=e.status===`ny`,n=e.include_review_cards||e.topic===`pakke`,r=encodeURIComponent(`SmakSync & Aabak Studio: Priser og informasjon for ${e.restaurant_name||`din restaurant`}`),i=encodeURIComponent(`Hei ${e.contact_person||``}!

Takk for din henvendelse vedrørende «${e.topic_label||`Priser og informasjon`}» for ${e.restaurant_name||`din restaurant`}.

Vi oversender med dette informasjon og prisoversikt for SmakSync sine digitale menyer og kontaktløse NFC-bordkort.${n?`

Vi har også inkludert tilbud på Aabak Studio Google NFC Review Cards for disken/kassen slik at dere kan samle inn flere 5-stjerners anmeldelser fra fornøyde gjester parallelt med bordmenyene.`:``}

${e.message?`Angående din kommentar:
> "${e.message}"

`:``}Våre pakker inkluderer:
• Fullt oppsatt digital meny med live sanntidssynk
• Personlig kontrollpanel for umiddelbar redigering av retter og priser
• Valgfrie høykvalitets NFC- og QR-menykort for bordene (akryl eller eik)
${n?`• Aabak Studio Google NFC Review Cards for disken (1-tæpp rett til Google-anmeldelse)
`:``}• Ingen app-nedlasting påkrevd for gjestene

Har du anledning til en kort prat på telefon (${e.phone||`ditt oppgitte nummer`}) denne uken, eller ønsker du at vi oversender et skreddersydd pristilbud direkte på e-post?

Med vennlig hilsen,
Leon / SmakSync Studio (Aabak Studio)
aabakstudio@gmail.com
https://aabakstudio.com/SmakSync/ · https://aabakstudio.com/NfcReview/`),y=`mailto:${encodeURIComponent(e.email)}?subject=${r}&body=${i}`,S=e.phone?`tel:${e.phone.replace(/[^0-9+]/g,``)}`:`#`;return`
            <tr class="hover:bg-zinc-50/80 transition-colors ${t?`bg-emerald-50/20 font-medium`:``}">
              <!-- Tidspunkt -->
              <td class="py-3 px-3.5 whitespace-nowrap text-zinc-500 text-xs font-mono">
                ${Q(e.created_at)}
              </td>

              <!-- Restaurant -->
              <td class="py-3 px-3.5">
                <div class="font-bold text-zinc-950 text-sm flex items-center gap-1.5">
                  ${t?`<span class="h-2 w-2 rounded-full bg-emerald-500 shrink-0" title="Ny henvendelse"></span>`:``}
                  <span>${C(e.restaurant_name||`Uten navn`)}</span>
                </div>
                <span class="text-[10px] text-zinc-400 font-normal">Kilde: ${C(e.source||`Web`)}</span>
              </td>

              <!-- Kontaktperson & E-post (TYDELIG MERKET HVEM MAN SKAL SENDE MAIL TILBAKE TIL) -->
              <td class="py-3 px-3.5">
                <div class="font-semibold text-zinc-900">${C(e.contact_person||`Ikke oppgitt`)}</div>
                <div class="mt-0.5">
                  <a
                    href="${y}"
                    onclick="markInquiryAsReplied(${a(e.id)})"
                    class="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-900 hover:underline bg-emerald-50 hover:bg-emerald-100 px-2 py-0.5 rounded border border-emerald-200 transition-colors"
                    title="Send e-postsvar til denne adressen"
                  >
                    <svg class="h-3 w-3 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                    <span>${C(e.email)}</span>
                  </a>
                </div>
              </td>

              <!-- Telefon -->
              <td class="py-3 px-3 whitespace-nowrap">
                ${e.phone?`
                  <a href="${S}" class="font-mono text-zinc-800 hover:text-zinc-950 font-medium inline-flex items-center gap-1 hover:underline">
                    <svg class="h-3 w-3 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                    </svg>
                    <span>${C(e.phone)}</span>
                  </a>
                `:`<span class="text-zinc-400 text-xs">-</span>`}
              </td>

              <!-- Kategori & Melding -->
              <td class="py-3 px-3.5 max-w-xs">
                <div class="flex flex-wrap items-center gap-1 mb-1">
                  <span class="inline-block text-[11px] font-semibold text-zinc-700 bg-zinc-100 border border-zinc-200 px-2 py-0.5 rounded">
                    ${C(e.topic_label||`Priser`)}
                  </span>
                  ${n?`
                    <span class="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-300 px-1.5 py-0.5 rounded" title="Kunden ønsker også tilbud på Google NFC Review Cards">
                      <span>⭐ + Review-kort</span>
                    </span>
                  `:``}
                </div>
                ${e.message?`
                  <p class="text-xs text-zinc-600 line-clamp-2 italic" title="${C(e.message)}">
                    "${C(e.message)}"
                  </p>
                `:`<p class="text-[11px] text-zinc-400 italic">Ingen melding lagt ved</p>`}
              </td>

              <!-- Status -->
              <td class="py-3 px-3 text-center whitespace-nowrap">
                <button
                  type="button"
                  onclick="toggleInquiryStatus(${a(e.id)})"
                  class="cursor-pointer transition-all"
                  title="Klikk for å endre status"
                >
                  ${t?`
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100">
                      <span class="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                      <span>Ubehandlet</span>
                    </span>
                  `:`
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-700 border border-zinc-200 hover:bg-zinc-200">
                      <svg class="h-3 w-3 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span>Besvart</span>
                    </span>
                  `}
                </button>
              </td>

              <!-- Handlinger / Send svar -->
              <td class="py-3 px-3.5 text-right whitespace-nowrap space-x-1.5">
                <a
                  href="${y}"
                  onclick="markInquiryAsReplied(${a(e.id)})"
                  class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold transition-all shadow-xs"
                  title="Åpne ferdig utfylt e-post i e-postprogrammet"
                >
                  <svg class="h-3.5 w-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  <span>Send mail</span>
                </a>

                <button
                  type="button"
                  onclick="openInquiryModal(${a(e.id)})"
                  class="inline-flex items-center px-2 py-1.5 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-700 text-xs font-medium transition-colors"
                  title="Vis alle detaljer"
                >
                  Detaljer
                </button>

                <button
                  type="button"
                  onclick="deleteInquiry(${a(e.id)})"
                  class="p-1.5 text-zinc-400 hover:text-rose-600 rounded hover:bg-rose-50 transition-colors"
                  title="Slett henvendelse"
                >
                  <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  </svg>
                </button>
              </td>
            </tr>
          `}).join(``)}localStorage.removeItem(`smaksync_pricing_inquiries`),window.setInquiriesFilter=function(e){J=e,[`alle`,`ny`,`besvart`].forEach(t=>{let n=document.getElementById(`filter-inq-${t}`);n&&(n.className=t===e?`px-2.5 py-1 rounded-md bg-zinc-950 text-white font-semibold transition-all`:`px-2.5 py-1 rounded-md text-zinc-600 hover:text-zinc-950 transition-all`)}),$()},window.handleSearchInquiries=function(e){Y=(e.target.value||``).trim(),$()},window.markInquiryAsReplied=async function(e){let t=q.find(t=>t.id===e);if(t&&t.status!==`besvart`){if(t.status=`besvart`,k&&E)try{await f(y(E,`inquiries`,e),{status:`besvart`})}catch(e){alert(`Kunne ikke lagre endringen: `+c(e))}$(),U(`✓ Henvendelse for "${t.restaurant_name}" merket som besvart.`)}},window.toggleInquiryStatus=async function(e){let t=q.find(t=>t.id===e);if(!t)return;let n=t.status===`ny`?`besvart`:`ny`;if(t.status=n,k&&E)try{await f(y(E,`inquiries`,e),{status:n})}catch(e){alert(`Kunne ikke lagre endringen: `+c(e))}$(),U(`✓ Status endret til ${n===`ny`?`Ubehandlet`:`Besvart`}`)},window.deleteInquiry=async function(e){let t=q.find(t=>t.id===e),n=t?t.restaurant_name:e;if(confirm(`Slette henvendelsen fra "${n}"?`)){if(q=q.filter(t=>t.id!==e),k&&E)try{await r(y(E,`inquiries`,e))}catch(e){alert(`Kunne ikke lagre endringen: `+c(e))}$(),U(`✓ Henvendelse slettet.`)}},window.openInquiryModal=function(e){let t=q.find(t=>t.id===e);if(!t)return;X=e,document.getElementById(`inq-modal-title`).innerText=t.restaurant_name||`Henvendelse`,document.getElementById(`inq-modal-subtitle`).innerText=`Mottatt: ${Q(t.created_at)} · Status: ${t.status===`ny`?`Ubehandlet`:`Besvart`}`,document.getElementById(`inq-modal-rest-name`).innerText=t.restaurant_name||`-`,document.getElementById(`inq-modal-topic`).innerText=t.topic_label||t.topic||`Priser`,document.getElementById(`inq-modal-person`).innerText=t.contact_person||`-`;let n=document.getElementById(`inq-modal-email-link`);n.innerText=t.email||`-`,n.href=t.email?`mailto:${t.email}`:`#`;let r=document.getElementById(`inq-modal-phone-link`);r.innerText=t.phone||`Ikke oppgitt`,r.href=t.phone?`tel:${t.phone.replace(/[^0-9+]/g,``)}`:`#`;let i=document.getElementById(`inq-modal-message`);i.innerText=t.message?`«${t.message}»`:`Ingen utfyllende melding lagt inn av kunden.`;let y=encodeURIComponent(`SmakSync: Priser og informasjon for ${t.restaurant_name||`din restaurant`}`),S=encodeURIComponent(`Hei ${t.contact_person||``}!

Takk for din henvendelse til SmakSync vedrørende «${t.topic_label||`Priser og informasjon`}».

Vi oversender med dette informasjon og prisoversikt tilpasset ${t.restaurant_name||`din restaurant`}.

${t.message?`Angående din kommentar:
> "${t.message}"

`:``}Med vennlig hilsen,
Leon / SmakSync Studio
aabakstudio@gmail.com`),s=document.getElementById(`inq-modal-mailto-btn`);s.href=`mailto:${encodeURIComponent(t.email)}?subject=${y}&body=${S}`,s.onclick=()=>{markInquiryAsReplied(e)};let b=document.getElementById(`inq-modal-toggle-status-btn`);b.innerText=t.status===`ny`?`Merk som besvart`:`Merk som ubehandlet`,document.getElementById(`inquiry-modal`).classList.remove(`hidden`)},window.closeInquiryModal=function(){document.getElementById(`inquiry-modal`).classList.add(`hidden`),X=null},window.toggleInquiryModalStatus=function(){X&&(toggleInquiryStatus(X),openInquiryModal(X))},window.deleteCurrentModalInquiry=function(){if(!X)return;let e=X;closeInquiryModal(),deleteInquiry(e)},D?e(D,function(e){let t=x(e);document.getElementById(`superadmin-lock-view`).classList.toggle(`hidden`,t),document.getElementById(`superadmin-app-container`).classList.toggle(`hidden`,!t),document.getElementById(`superadmin-login-status`).classList.add(`hidden`),t?(z(``),R||(R=!0,function(){if(k&&E)try{let e=n(E,`restaurants`);I=l(e,async e=>{ae(e);let t=[];for(let r of e.docs){let e=r.data(),i=0;try{i=(await s(n(E,`restaurants`,r.id,`menu_items`))).size}catch{i=0}t.push({id:r.id,name:e.name||r.id,logo_url:e.logo_url||``,itemCount:i,created_at:e.created_at||new Date().toISOString()})}j=t,V()},e=>{console.error(`onSnapshot feil i Firestore:`,e),A(!1,`Avvist: `+(e.code||`permission-denied`));let t=document.getElementById(`stat-db-mode`);t&&(t.innerText=`Feil: ${e.code||`permission-denied`}`)})}catch(e){console.warn(`Kunne ikke starte onSnapshot mot Firestore:`,e),B()}else B()}(),function(){if(k&&E)try{let e=n(E,`inquiries`);L=l(e,e=>{let t=[];e.forEach(e=>{let n=e.data();t.push({id:e.id,restaurant_name:n.restaurant_name||``,contact_person:n.contact_person||``,phone:n.phone||``,email:n.email||``,topic:n.topic||`priser`,topic_label:n.topic_label||n.topic||`Priser`,include_review_cards:!!n.include_review_cards,message:n.message||``,created_at:n.created_at||new Date().toISOString(),status:n.status||`ny`,source:n.source||`web`})}),t.sort((e,t)=>new Date(t.created_at)-new Date(e.created_at)),q=t,$()},e=>{console.warn(`Firestore inquiries onSnapshot feil, bruker lokal lagring:`,e),Z()})}catch(e){console.warn(`Kunne ikke koble til Firestore inquiries:`,e),Z()}else Z()}(),F=l(n(E,`restaurant_access`),e=>{P=new Map(e.docs.map(e=>[e.id,e.data({serverTimestamps:`estimate`}).created_at?.toDate?.()||null])),V()},e=>console.error(`Kunne ikke hente kodene:`,e)))):(function(){if(F){try{F()}catch{}F=null}if(N.clear(),P=new Map,I){try{I()}catch{}I=null}if(L){try{L()}catch{}L=null}j=[],q=[],R=!1;let e=document.getElementById(`restaurants-table-body`);e&&(e.innerHTML=``);let t=document.getElementById(`inquiries-table-body`);t&&(t.innerHTML=``)}(),e&&z(`Kontoen ${e.email||``} har ikke tilgang til superpanelet. Velg en annen konto.`))}):z(`Fikk ikke kontakt med Firebase. Last siden på nytt.`);