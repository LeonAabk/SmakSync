// Eksempelmeny for nye steder. Lages fra superpanelet eller fra en tom meny i eierpanelet.
const dish = (name, name_en, category, price, description, description_en, allergens, badge = 'none') => ({
  name, name_en, category, price, description, description_en, allergens, badge, portion_info: '', image_url: '', sold_out: false
});

export const DEFAULT_CATEGORIES = ['Forrett', 'Hovedrett', 'Desserter', 'Drikke'];

export const SAMPLE_DISHES = [
  dish('Ceviche av kveite', 'Halibut ceviche', 'Forrett', 175, 'Tindved, sjalottløk, koriander og sprø jordskokkchips.', 'Sea buckthorn, shallots, coriander and crispy sunchoke chips.', 'Fisk'),
  dish('Trøffelburger', 'Truffle burger', 'Hovedrett', 225, '200 g kvernet norsk storfe, trøffelmajones, lagret cheddar og smørstekt brioche.', '200 g minced Norwegian beef, truffle mayonnaise, aged cheddar and butter-toasted brioche.', 'Gluten (hvete), Melk, Egg', 'bestseller'),
  dish('Pannestekt kveite', 'Pan-fried halibut', 'Hovedrett', 365, 'Bresert purreløk, ramsløkolje og champagnesmør.', 'Braised leeks, wild garlic oil and champagne butter sauce.', 'Melk, Fisk, Sulfitt', 'special'),
  dish('Multer og is', 'Cloudberries and ice cream', 'Desserter', 165, 'Villmulter, karamellisert hvit sjokolade og tindvedsirup.', 'Wild cloudberries, caramelised white chocolate and sea buckthorn syrup.', 'Melk, Soya'),
  dish('Husets øl', 'House beer', 'Drikke', 115, '0,33 l på flaske.', '0.33 l bottle.', 'Gluten (bygg)')
];
