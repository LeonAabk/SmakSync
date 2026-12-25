// Eksempelmenyene på forsiden. Stedene er oppdiktet.
// Hver tekst er [norsk, engelsk].
export const STEDER = [
  {
    type: 'Kafé',
    klasse: 'kafe',
    navn: 'Surdeig & Søtt',
    om: ['Surdeigsbrød, bakst og kaffe', 'Sourdough, pastries and coffee'],
    retter: [
      { navn: ['Kardemommebolle', 'Cardamom bun'], om: ['Kardemomme, rørossmør og luftig surdeig', 'Cardamom, Røros butter and soft sourdough'], allergener: ['hvete, melk', 'wheat, milk'], pris: 48 },
      { navn: ['Mandelcroissant', 'Almond croissant'], om: ['Bakt to ganger, med ristede mandler', 'Baked twice, with toasted almonds'], allergener: ['gluten, nøtter, melk', 'gluten, nuts, milk'], pris: 56 },
      { navn: ['Kanelknute', 'Cinnamon knot'], om: ['Med ceylonkanel og perlesukker', 'With Ceylon cinnamon and pearl sugar'], allergener: ['hvete, melk', 'wheat, milk'], pris: 46, utsolgt: true },
      { navn: ['Avokadotoast', 'Avocado toast'], om: ['Posjert egg og chiliflak på landbrød', 'Poached egg and chilli flakes on country bread'], allergener: ['egg, gluten', 'egg, gluten'], pris: 145 }
    ]
  },
  {
    type: 'Restaurant',
    klasse: 'restaurant',
    navn: 'Restaurant Eik & Gran',
    om: ['Sesongens råvarer', 'Seasonal ingredients'],
    retter: [
      { navn: ['Trøffelburger', 'Truffle burger'], om: ['Norsk storfe, trøffelmajones og cheddar', 'Norwegian beef, truffle mayo and cheddar'], allergener: ['gluten, melk, egg', 'gluten, milk, egg'], pris: 220 },
      { navn: ['Pannestekt kveite', 'Pan-fried halibut'], om: ['Purreløk, ramsløkolje og smørsaus', 'Leek, wild garlic oil and butter sauce'], allergener: ['fisk, melk, sulfitt', 'fish, milk, sulphite'], pris: 365 },
      { navn: ['Villtorsk', 'Wild cod'], om: ['Saltbakt sellerirot og sandefjordsmør', 'Salt-baked celeriac and butter sauce'], allergener: ['fisk, melk, selleri', 'fish, milk, celery'], pris: 315, utsolgt: true },
      { navn: ['Multer og is', 'Cloudberries and ice cream'], om: ['Villmulter og karamellisert hvit sjokolade', 'Wild cloudberries and caramelised white chocolate'], allergener: ['melk', 'milk'], pris: 165 }
    ]
  },
  {
    type: 'Bar',
    klasse: 'bar',
    navn: 'Vesper Cocktail Bar',
    om: ['Cocktailer og alkoholfritt', 'Cocktails and alcohol-free'],
    retter: [
      { navn: ['Nordic Old Fashioned', 'Nordic Old Fashioned'], om: ['Lagret akevitt, bourbon og røsslyngsirup', 'Aged aquavit, bourbon and heather syrup'], pris: 175 },
      { navn: ['Smoked Paloma', 'Smoked Paloma'], om: ['Mezcal, rosa grapefrukt og lime', 'Mezcal, pink grapefruit and lime'], pris: 165 },
      { navn: ['Eple og timian', 'Apple and thyme'], om: ['Alkoholfri, med eplemost fra Hardanger', 'Alcohol-free, with apple juice from Hardanger'], pris: 95 },
      { navn: ['Espresso Martini', 'Espresso Martini'], om: ['Vodka, espresso, kaffelikør og vanilje', 'Vodka, espresso, coffee liqueur and vanilla'], pris: 170, utsolgt: true }
    ]
  }
];
