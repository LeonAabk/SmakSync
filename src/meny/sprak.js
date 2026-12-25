// Tekster og oversettelser for gjestemenyen (meny.html)

export const LANGUAGES = [
  { code: 'no', native: 'Norsk', locale: 'nb' },
  { code: 'en', native: 'English', locale: 'en' },
  { code: 'de', native: 'Deutsch', locale: 'de' },
  { code: 'fr', native: 'Français', locale: 'fr' },
  { code: 'es', native: 'Español', locale: 'es' }
];

export const UI = {
  no: {
    menu: 'Meny', table: 'Bord', language: 'Språk', categories: 'Kategorier', other: 'Annet',
    search: 'Søk i menyen', noHits: 'Ingen retter passer til søket.', empty: 'Det er ingen retter i menyen akkurat nå. Spør servitøren.',
    soldOut: 'Utsolgt', allergens: 'Allergener', noAllergenInfo: 'Allergener er ikke oppgitt', showNorwegian: 'Vis norske navn også',
    allergyNote: 'Er du allergisk eller usikker? Spør servitøren før du bestiller.', madeWith: 'Laget med',
    loading: 'Henter menyen …', failed: 'Vi fikk ikke hentet menyen. Spør servitøren, eller prøv igjen.', retry: 'Prøv igjen',
    notFound: 'Vi fant ikke denne menyen. Hold mobilen mot kortet på nytt, eller spør servitøren.',
    wifi: 'Wifi', network: 'Nettverk', password: 'Passord', copy: 'Kopier passordet', copied: 'Kopiert', noPassword: 'Nettverket har ikke passord.',
    announcement: { warning: 'Viktig', success: 'Tilbud' },
    badges: { special: 'Husets anbefaling', bestseller: 'Populær', vegan: 'Vegetar', new: 'Nyhet' }
  },
  en: {
    menu: 'Menu', table: 'Table', language: 'Language', categories: 'Categories', other: 'Other',
    search: 'Search the menu', noHits: 'No dishes match your search.', empty: 'There are no dishes on the menu right now. Please ask your waiter.',
    soldOut: 'Sold out', allergens: 'Allergens', noAllergenInfo: 'Allergens are not listed', showNorwegian: 'Show Norwegian names too',
    allergyNote: 'Allergic or unsure? Ask your waiter before you order.', madeWith: 'Made with',
    loading: 'Loading the menu …', failed: 'We could not load the menu. Ask your waiter, or try again.', retry: 'Try again',
    notFound: 'We could not find this menu. Hold your phone to the card again, or ask your waiter.',
    wifi: 'Wi-Fi', network: 'Network', password: 'Password', copy: 'Copy password', copied: 'Copied', noPassword: 'This network has no password.',
    announcement: { warning: 'Important', success: 'Special offer' },
    badges: { special: 'House recommendation', bestseller: 'Popular', vegan: 'Vegetarian', new: 'New' }
  },
  de: {
    menu: 'Speisekarte', table: 'Tisch', language: 'Sprache', categories: 'Kategorien', other: 'Weiteres',
    search: 'Speisekarte durchsuchen', noHits: 'Keine Gerichte gefunden.', empty: 'Zurzeit stehen keine Gerichte auf der Karte. Bitte fragen Sie das Personal.',
    soldOut: 'Ausverkauft', allergens: 'Allergene', noAllergenInfo: 'Allergene sind nicht angegeben', showNorwegian: 'Auch norwegische Namen zeigen',
    allergyNote: 'Allergisch oder unsicher? Fragen Sie das Personal, bevor Sie bestellen.', madeWith: 'Erstellt mit',
    loading: 'Speisekarte wird geladen …', failed: 'Die Speisekarte konnte nicht geladen werden. Fragen Sie das Personal oder versuchen Sie es erneut.', retry: 'Erneut versuchen',
    notFound: 'Diese Speisekarte wurde nicht gefunden. Halten Sie Ihr Handy erneut an die Karte oder fragen Sie das Personal.',
    wifi: 'WLAN', network: 'Netzwerk', password: 'Passwort', copy: 'Passwort kopieren', copied: 'Kopiert', noPassword: 'Dieses Netzwerk hat kein Passwort.',
    announcement: { warning: 'Wichtig', success: 'Angebot' },
    badges: { special: 'Empfehlung des Hauses', bestseller: 'Beliebt', vegan: 'Vegetarisch', new: 'Neu' }
  },
  fr: {
    menu: 'Menu', table: 'Table', language: 'Langue', categories: 'Catégories', other: 'Autres',
    search: 'Rechercher dans le menu', noHits: 'Aucun plat ne correspond à la recherche.', empty: 'Aucun plat au menu pour le moment. Demandez au serveur.',
    soldOut: 'Épuisé', allergens: 'Allergènes', noAllergenInfo: 'Allergènes non indiqués', showNorwegian: 'Afficher aussi les noms norvégiens',
    allergyNote: 'Une allergie ou un doute ? Demandez au serveur avant de commander.', madeWith: 'Créé avec',
    loading: 'Chargement du menu …', failed: 'Impossible de charger le menu. Demandez au serveur ou réessayez.', retry: 'Réessayer',
    notFound: 'Ce menu est introuvable. Approchez à nouveau votre téléphone de la carte ou demandez au serveur.',
    wifi: 'Wi-Fi', network: 'Réseau', password: 'Mot de passe', copy: 'Copier le mot de passe', copied: 'Copié', noPassword: 'Ce réseau n’a pas de mot de passe.',
    announcement: { warning: 'Important', success: 'Offre' },
    badges: { special: 'Recommandation de la maison', bestseller: 'Populaire', vegan: 'Végétarien', new: 'Nouveau' }
  },
  es: {
    menu: 'Menú', table: 'Mesa', language: 'Idioma', categories: 'Categorías', other: 'Otros',
    search: 'Buscar en el menú', noHits: 'Ningún plato coincide con la búsqueda.', empty: 'Ahora mismo no hay platos en el menú. Pregunte al camarero.',
    soldOut: 'Agotado', allergens: 'Alérgenos', noAllergenInfo: 'Alérgenos no indicados', showNorwegian: 'Mostrar también los nombres noruegos',
    allergyNote: '¿Tiene alergia o dudas? Pregunte al camarero antes de pedir.', madeWith: 'Hecho con',
    loading: 'Cargando el menú …', failed: 'No se pudo cargar el menú. Pregunte al camarero o inténtelo de nuevo.', retry: 'Reintentar',
    notFound: 'No encontramos este menú. Acerque de nuevo el teléfono a la tarjeta o pregunte al camarero.',
    wifi: 'Wifi', network: 'Red', password: 'Contraseña', copy: 'Copiar la contraseña', copied: 'Copiado', noPassword: 'Esta red no tiene contraseña.',
    announcement: { warning: 'Importante', success: 'Oferta' },
    badges: { special: 'Recomendación de la casa', bestseller: 'Popular', vegan: 'Vegetariano', new: 'Nuevo' }
  }
};

// Kategoriene i admin står i entall. Som overskrift leser flertall bedre.
const CATEGORY_NO = { Hovedrett: 'Hovedretter', Forrett: 'Forretter', Dessert: 'Desserter' };

export const CATEGORY_MAP = {
  'Hovedrett': { en: 'Mains', de: 'Hauptgerichte', fr: 'Plats Principaux', es: 'Platos Principales' },
  'Forrett': { en: 'Starters', de: 'Vorspeisen', fr: 'Entrées', es: 'Entrantes' },
  'Desserter': { en: 'Desserts', de: 'Desserts', fr: 'Desserts', es: 'Postres' },
  'Dessert': { en: 'Desserts', de: 'Desserts', fr: 'Desserts', es: 'Postres' },
  'Drikke': { en: 'Drinks', de: 'Getränke', fr: 'Boissons', es: 'Bebidas' },
  'Lunsj': { en: 'Lunch', de: 'Mittagessen', fr: 'Déjeuner', es: 'Almuerzo' },
  'Småretter': { en: 'Small Plates', de: 'Kleine Gerichte', fr: 'Petites Assiettes', es: 'Tapas' },
  'Sides': { en: 'Sides', de: 'Beilagen', fr: 'Accompagnements', es: 'Guarniciones' },
  'Tilbehør': { en: 'Sides', de: 'Beilagen', fr: 'Accompagnements', es: 'Guarniciones' },
  'Vin': { en: 'Wine', de: 'Wein', fr: 'Vin', es: 'Vinos' },
  'Vinkart': { en: 'Wine List', de: 'Weinkarte', fr: 'Carte des Vins', es: 'Carta de Vinos' },
  'Øl': { en: 'Beer', de: 'Bier', fr: 'Bière', es: 'Cervezas' },
  'Kaffe': { en: 'Coffee & Tea', de: 'Kaffee & Tee', fr: 'Café & Thé', es: 'Café y Té' },
  'Barnemeny': { en: 'Kids Menu', de: 'Kindermenü', fr: 'Menu Enfant', es: 'Menú Infantil' }
};

export const ALLERGEN_TERMS = {
  en: [
    [/\bGluten \(hvete\)/gi, 'Gluten (wheat)'],
    [/\bGluten \(bygg\)/gi, 'Gluten (barley)'],
    [/\bGluten \(havre\)/gi, 'Gluten (oats)'],
    [/\bGluten \(rug\)/gi, 'Gluten (rye)'],
    [/\bGluten\b/gi, 'Gluten'],
    [/\bMelk\b/gi, 'Milk / Dairy'],
    [/\bEgg\b/gi, 'Eggs'],
    [/\bFisk\b/gi, 'Fish'],
    [/\bSkalldyr\b/gi, 'Shellfish / Crustaceans'],
    [/\bBløtdyr\b/gi, 'Molluscs'],
    [/\bNøtter\b/gi, 'Tree nuts'],
    [/\bPeanøtter\b/gi, 'Peanuts'],
    [/\bSoya\b/gi, 'Soy'],
    [/\bSelleri\b/gi, 'Celery'],
    [/\bSennep\b/gi, 'Mustard'],
    [/\bSesamfrø/gi, 'Sesame seeds'],
    [/\bSulfitt\b/gi, 'Sulphites'],
    [/\bLupin\b/gi, 'Lupin'],
    [/\bIngen kjente allergener\b/gi, 'No known allergens']
  ],
  de: [
    [/\bGluten \(hvete\)/gi, 'Gluten (Weizen)'],
    [/\bGluten \(bygg\)/gi, 'Gluten (Gerste)'],
    [/\bGluten \(havre\)/gi, 'Gluten (Hafer)'],
    [/\bGluten \(rug\)/gi, 'Gluten (Roggen)'],
    [/\bGluten\b/gi, 'Gluten'],
    [/\bMelk\b/gi, 'Milch / Laktose'],
    [/\bEgg\b/gi, 'Eier'],
    [/\bFisk\b/gi, 'Fisch'],
    [/\bSkalldyr\b/gi, 'Krebstiere'],
    [/\bBløtdyr\b/gi, 'Weichtiere'],
    [/\bNøtter\b/gi, 'Schalenfrüchte'],
    [/\bPeanøtter\b/gi, 'Erdnüsse'],
    [/\bSoya\b/gi, 'Soja'],
    [/\bSelleri\b/gi, 'Sellerie'],
    [/\bSennep\b/gi, 'Senf'],
    [/\bSesamfrø/gi, 'Sesamsamen'],
    [/\bSulfitt\b/gi, 'Sulfite'],
    [/\bLupin\b/gi, 'Lupine'],
    [/\bIngen kjente allergener\b/gi, 'Keine bekannten Allergene']
  ],
  fr: [
    [/\bGluten \(hvete\)/gi, 'Gluten (blé)'],
    [/\bGluten \(bygg\)/gi, 'Gluten (orge)'],
    [/\bGluten \(havre\)/gi, 'Gluten (avoine)'],
    [/\bGluten \(rug\)/gi, 'Gluten (seigle)'],
    [/\bGluten\b/gi, 'Gluten'],
    [/\bMelk\b/gi, 'Lait / Produits laitiers'],
    [/\bEgg\b/gi, 'Œufs'],
    [/\bFisk\b/gi, 'Poisson'],
    [/\bSkalldyr\b/gi, 'Crustacés'],
    [/\bBløtdyr\b/gi, 'Mollusques'],
    [/\bNøtter\b/gi, 'Fruits à coque'],
    [/\bPeanøtter\b/gi, 'Arachides'],
    [/\bSoya\b/gi, 'Soja'],
    [/\bSelleri\b/gi, 'Céleri'],
    [/\bSennep\b/gi, 'Moutarde'],
    [/\bSesamfrø/gi, 'Graines de sésame'],
    [/\bSulfitt\b/gi, 'Sulfites'],
    [/\bLupin\b/gi, 'Lupin'],
    [/\bIngen kjente allergener\b/gi, 'Aucun allergène connu']
  ],
  es: [
    [/\bGluten \(hvete\)/gi, 'Gluten (trigo)'],
    [/\bGluten \(bygg\)/gi, 'Gluten (cebada)'],
    [/\bGluten \(havre\)/gi, 'Gluten (avena)'],
    [/\bGluten \(rug\)/gi, 'Gluten (centeno)'],
    [/\bGluten\b/gi, 'Gluten'],
    [/\bMelk\b/gi, 'Leche / Lácteos'],
    [/\bEgg\b/gi, 'Huevos'],
    [/\bFisk\b/gi, 'Pescado'],
    [/\bSkalldyr\b/gi, 'Crustáceos'],
    [/\bBløtdyr\b/gi, 'Moluscos'],
    [/\bNøtter\b/gi, 'Frutos de cáscara'],
    [/\bPeanøtter\b/gi, 'Cacahuetes'],
    [/\bSoya\b/gi, 'Soja'],
    [/\bSelleri\b/gi, 'Apio'],
    [/\bSennep\b/gi, 'Mostaza'],
    [/\bSesamfrø/gi, 'Granos de sésamo'],
    [/\bSulfitt\b/gi, 'Sulfitos'],
    [/\bLupin\b/gi, 'Altramuz'],
    [/\bIngen kjente allergener\b/gi, 'Sin alérgenos conocidos']
  ]
};

export const CURATED_DISH_TRANSLATIONS = {
  'Trøffelburger': {
    en: { name: 'Truffle burger', desc: '200g minced Norwegian beef, truffle mayonnaise, aged cheddar cheese and butter-toasted brioche bun.' },
    de: { name: 'Trüffelburger', desc: '200g gehacktes norwegisches Rindfleisch, Trüffelmayonnaise, gereifter Cheddar und gebutterte Brioche.' },
    fr: { name: 'Burger à la truffe', desc: '200g de bœuf norvégien haché, mayonnaise à la truffe, cheddar affiné et brioche toastée au beurre.' },
    es: { name: 'Hamburguesa de trufa', desc: '200g de ternera noruega picada, mayonesa de trufa, queso cheddar curado y brioche tostado a la mantequilla.' }
  },
  'Truffle & Dry-Aged Burger': {
    en: { name: 'Truffle & Dry-Aged Burger', desc: '200g minced Norwegian beef, truffle mayonnaise, aged cheddar cheese and butter-toasted brioche bun.' },
    de: { name: 'Trüffel & Dry-Aged Burger', desc: '200g gehacktes norwegisches Rindfleisch, Trüffelmayonnaise, gereifter Cheddar und gebutterte Brioche.' },
    fr: { name: 'Burger Truffe & Bœuf Affiné', desc: '200g de bœuf norvégien haché, mayonnaise à la truffe, cheddar affiné et brioche toastée au beurre.' },
    es: { name: 'Hamburguesa de Trufa y Vaca Madurada', desc: '200g de ternera noruega picada, mayonesa de trufa, queso cheddar curado y brioche tostado a la mantequilla.' }
  },
  'Pannestekt Kveite': {
    en: { name: 'Pan-Seared Halibut', desc: 'Braised leeks, wild ramson garlic oil and champagne beurre blanc.' },
    de: { name: 'Gebratener Heilbutt', desc: 'Geschmorter Lauch, Bärlauchöl und Champagner-Beurre-Blanc.' },
    fr: { name: 'Flétan Poêlé', desc: 'Poireaux braisés, huile d\'ail des ours et beurre blanc au champagne.' },
    es: { name: 'Fletán a la Plancha', desc: 'Puerros braseados, aceite de ajo de oso silvestre y beurre blanc al champán.' }
  },
  'Dagens Fangst: Villtorsk': {
    en: { name: 'Catch of the Day: Wild Arctic Cod', desc: 'Salt-baked celeriac root, rich Sandefjord butter sauce and crispy fried capers.' },
    de: { name: 'Fang des Tages: Wilder Kabeljau', desc: 'Salzgebackener Sellerie, Sandefjord-Buttersauce und knusprig frittierte Kapern.' },
    fr: { name: 'Pêche du Jour: Morue Sauvage', desc: 'Céleri-rave cuit au sel, sauce au beurre de Sandefjord et câpres croustillantes.' },
    es: { name: 'Captura del Día: Bacalao Salvaje', desc: 'Apionabo horneado a la sal, salsa de mantequilla de Sandefjord y alcaparras crujientes.' }
  },
  'Villkveite Ceviche': {
    en: { name: 'Wild Halibut Ceviche', desc: 'Arctic sea buckthorn, shallots, fresh coriander and crispy sunchoke chips.' },
    de: { name: 'Wilder Heilbutt Ceviche', desc: 'Arktischer Sanddorn, Schalotten, frischer Koriander und knusprige Topinamburchips.' },
    fr: { name: 'Ceviche de Flétan Sauvage', desc: 'Argousier arctique, échalotes, coriandre fraîche et chips croustillantes de topinambour.' },
    es: { name: 'Ceviche de Fletán Salvaje', desc: 'Espino amarillo ártico, chalotas, cilantro fresco y chips crujientes de tupinambo.' }
  },
  'Husets Focaccia & Pisket Smør': {
    en: { name: 'House Sourdough Focaccia & Whipped Butter', desc: 'Freshly baked sourdough focaccia with rosemary and sea salt from Røros.' },
    de: { name: 'Hausgemachte Focaccia & Aufgeschlagene Butter', desc: 'Frisch gebackene Sauerteig-Focaccia mit Rosmarin und Meersalz aus Røros.' },
    fr: { name: 'Focaccia Maison & Beurre Fouetté', desc: 'Focaccia au levain fraîchement cuite au romarin et sel de mer de Røros.' },
    es: { name: 'Focaccia de Masa Madre y Mantequilla Batida', desc: 'Focaccia de masa madre recién horneada con romero y sal marina de Røros.' }
  },
  'Multer & Røros-is': {
    en: { name: 'Arctic Cloudberries & Røros Ice Cream', desc: 'Wild handpicked cloudberries, caramelized white chocolate crumble and sea buckthorn syrup.' },
    de: { name: 'Moltebeeren & Røros-Eis', desc: 'Wilde handgepflückte Moltebeeren, karamellisierte weiße Schokolade und Sanddornsirup.' },
    fr: { name: 'Plaquebières & Glace de Røros', desc: 'Plaquebières sauvages, chocolat blanc caramélisé et sirop d\'argousier.' },
    es: { name: 'Moras Árticas y Helado de Røros', desc: 'Moras árticas silvestres recolectadas a mano, chocolate blanco caramelizado y jarabe de espino amarillo.' }
  },
  'Nøgne Ø IPA (0.33l)': {
    en: { name: 'Nøgne Ø IPA (0.33l)', desc: 'Classic Norwegian craft IPA with generous hop profile and vibrant citrus notes.' },
    de: { name: 'Nøgne Ø IPA (0.33l)', desc: 'Klassisches norwegisches Craft-IPA mit kräftigem Hopfenprofil und Zitrusnoten.' },
    fr: { name: 'Nøgne Ø IPA (0.33l)', desc: 'IPA artisanale norvégienne classique avec un profil houblonné généreux et des notes d\'agrumes.' },
    es: { name: 'Nøgne Ø IPA (0.33l)', desc: 'IPA artesanal noruega clásica con generoso perfil de lúpulo y notas cítricas.' }
  },
  'Nordic Old Fashioned': {
    en: { name: 'Nordic Old Fashioned', desc: 'Oak cask-aged Norwegian aquavit, rye whiskey, heather honey syrup and aromatic orange oil.' },
    de: { name: 'Nordic Old Fashioned', desc: 'Im Eichenfass gereifter Aquavit, Rye Whiskey, Heidehonigsirup und Orangenöl.' },
    fr: { name: 'Nordic Old Fashioned', desc: 'Aquavit norvégien vieilli en fût de chêne, whisky de seigle, sirop de miel de bruyère et huile d\'orange.' },
    es: { name: 'Nordic Old Fashioned', desc: 'Aquavit noruego envejecido en barrica de roble, whisky de centeno, jarabe de miel de brezo y aceite de naranja.' }
  }
};

export const GLOSSARY_EN = [
  [/\bkvernet norsk storfe\b/gi, 'minced Norwegian beef'],
  [/\bnorsk storfe\b/gi, 'Norwegian beef'],
  [/\btrøffelmajones\b/gi, 'truffle mayonnaise'],
  [/\blagret cheddar\b/gi, 'aged cheddar cheese'],
  [/\bsmørstekt brioche\b/gi, 'butter-toasted brioche'],
  [/\bbresert purreløk\b/gi, 'braised leeks'],
  [/\bramsløkolje\b/gi, 'wild ramson garlic oil'],
  [/\bchampagne beurre blanc\b/gi, 'champagne beurre blanc'],
  [/\bsaltbakt sellerirot\b/gi, 'salt-baked celeriac root'],
  [/\bSandefjordsmør\b/gi, 'Sandefjord butter sauce'],
  [/\bfriterte kapers\b/gi, 'crispy fried capers'],
  [/\btindvedsirup\b/gi, 'sea buckthorn syrup'],
  [/\btindved\b/gi, 'sea buckthorn'],
  [/\bsjalottløk\b/gi, 'shallots'],
  [/\bkoriander\b/gi, 'fresh coriander'],
  [/\bsprø jordskokkchips\b/gi, 'crispy sunchoke chips'],
  [/\bjordskokk\b/gi, 'sunchoke'],
  [/\bnybakt surdeigsfocaccia\b/gi, 'freshly baked sourdough focaccia'],
  [/\bsurdeigsfocaccia\b/gi, 'sourdough focaccia'],
  [/\brosmarin\b/gi, 'rosemary'],
  [/\bhavsalt fra Røros\b/gi, 'sea salt from Røros'],
  [/\bvillmulter\b/gi, 'wild cloudberries'],
  [/\bmulter\b/gi, 'cloudberries'],
  [/\bkaramellisert hvit sjokolade\b/gi, 'caramelized white chocolate'],
  [/\bhvit sjokolade\b/gi, 'white chocolate'],
  [/\bRøros-is\b/gi, 'Røros ice cream'],
  [/\biskrem\b/gi, 'ice cream'],
  [/\bvillkveite\b/gi, 'wild halibut'],
  [/\bkveite\b/gi, 'halibut'],
  [/\bvilltorsk\b/gi, 'wild Arctic cod'],
  [/\btorsk\b/gi, 'cod'],
  [/\blaks\b/gi, 'salmon'],
  [/\børret\b/gi, 'trout'],
  [/\breker\b/gi, 'prawns'],
  [/\bkamskjell\b/gi, 'scallops'],
  [/\breinsdyr\b/gi, 'reindeer'],
  [/\bhjort\b/gi, 'venison'],
  [/\belg\b/gi, 'elk/moose'],
  [/\blam\b/gi, 'lamb'],
  [/\bkylling\b/gi, 'chicken'],
  [/\bpotetmos\b/gi, 'mashed potatoes'],
  [/\bpoteter\b/gi, 'potatoes'],
  [/\bkantareller\b/gi, 'chanterelles'],
  [/\bsopp\b/gi, 'mushrooms'],
  [/\brømme\b/gi, 'sour cream'],
  [/\bbrunost\b/gi, 'Norwegian brown cheese'],
  [/\bakevitt\b/gi, 'aquavit'],
  [/\bkaffe\b/gi, 'coffee'],
  [/\bvaffel\b/gi, 'waffle'],
  [/\bpannestekt\b/gi, 'pan-seared'],
  [/\bovnsbakt\b/gi, 'oven-baked'],
  [/\bgrillet\b/gi, 'grilled'],
  [/\brøkt\b/gi, 'smoked'],
  [/\bferskbakt\b/gi, 'freshly baked'],
  [/\bhjemmelaget\b/gi, 'homemade'],
  [/\bserveres med\b/gi, 'served with'],
  [/\bmed\b/gi, 'with'],
  [/\bog\b/gi, 'and']
];

/** Korn og nøtter. Kommer i parentes, for eksempel «Gluten (hvete, rug)». */
const KINDS = {
  hvete: { en: 'wheat', de: 'Weizen', fr: 'blé', es: 'trigo' },
  rug: { en: 'rye', de: 'Roggen', fr: 'seigle', es: 'centeno' },
  bygg: { en: 'barley', de: 'Gerste', fr: 'orge', es: 'cebada' },
  havre: { en: 'oats', de: 'Hafer', fr: 'avoine', es: 'avena' },
  spelt: { en: 'spelt', de: 'Dinkel', fr: 'épeautre', es: 'espelta' },
  mandel: { en: 'almond', de: 'Mandel', fr: 'amande', es: 'almendra' },
  hasselnøtt: { en: 'hazelnut', de: 'Haselnuss', fr: 'noisette', es: 'avellana' },
  valnøtt: { en: 'walnut', de: 'Walnuss', fr: 'noix', es: 'nuez' },
  cashewnøtt: { en: 'cashew', de: 'Cashewnuss', fr: 'noix de cajou', es: 'anacardo' },
  pekannøtt: { en: 'pecan', de: 'Pekannuss', fr: 'noix de pécan', es: 'nuez pecana' },
  paranøtt: { en: 'Brazil nut', de: 'Paranuss', fr: 'noix du Brésil', es: 'nuez de Brasil' },
  pistasjnøtt: { en: 'pistachio', de: 'Pistazie', fr: 'pistache', es: 'pistacho' },
  macadamianøtt: { en: 'macadamia nut', de: 'Macadamianuss', fr: 'noix de macadamia', es: 'nuez de macadamia' }
};
const translateKinds = (text, lang) =>
  text.replace(/\(([^)]*)\)/g, (all, inner) => `(${inner.split(',').map((k) => KINDS[k.trim().toLowerCase()]?.[lang] || k.trim()).join(', ')})`);

const FILLER_NO_ALLERGENS = /^ingen kjente allergener$/i;

export function translateCategory(name, lang) {
  if (lang === 'no') return CATEGORY_NO[name] || name;
  return CATEGORY_MAP[name]?.[lang] || name;
}

/** Ferdig allergenlinje på gjestens språk. Sier fra når restauranten ikke har fylt ut noe. */
export function allergenText(raw, lang) {
  const ui = UI[lang];
  const value = (raw || '').trim();
  if (!value) return `${ui.noAllergenInfo}.`;
  let out = value;
  if (lang !== 'no') {
    out = translateKinds(out, lang);
    ALLERGEN_TERMS[lang].forEach(([pattern, replacement]) => { out = out.replace(pattern, replacement); });
  }
  if (FILLER_NO_ALLERGENS.test(value)) return `${out}.`;
  // Tyske substantiv skal ha stor forbokstav
  return `${ui.allergens}: ${lang === 'de' ? out : out.toLowerCase()}`;
}

const curated = new Map(Object.entries(CURATED_DISH_TRANSLATIONS).map(([name, t]) => [name.toLowerCase(), t]));
const glossary = (text) => GLOSSARY_EN.reduce((out, [pattern, replacement]) => out.replace(pattern, replacement), text);

/**
 * Navn og beskrivelse på gjestens språk.
 * Rekkefølge: engelsk tekst fra admin, ferdige oversettelser, og til slutt ordlisten.
 * Tysk, fransk og spansk viser engelsk når retten ikke har en ferdig oversettelse.
 */
export function translateDish(dish, lang) {
  const name = (dish.name || '').trim();
  const description = (dish.description || '').trim();
  if (lang === 'no') return { name, description };
  const own = { name: (dish.name_en || '').trim(), description: (dish.description_en || '').trim() };
  const known = curated.get(name.toLowerCase());
  const best = lang === 'en' ? null : known?.[lang];
  return {
    name: best?.name || own.name || known?.en?.name || glossary(name),
    description: best?.desc || own.description || known?.en?.desc || glossary(description)
  };
}
