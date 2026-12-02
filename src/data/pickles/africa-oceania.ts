import type { Pickle } from '../types';

export const africaOceania: Pickle[] = [
  {
    slug: 'atchar',
    name: 'Atchar',
    localName: 'Atchar',
    aka: 'South African mango pickle',
    country: 'South Africa',
    region: 'Africa',
    ingredients: 'Green mango, carrot, onion, turmeric, chili, mustard seed, oil, vinegar',
    methods: ['Oil', 'Vinegar', 'Salt'],
    form: 'strip',
    heat: 2,
    tang: 4,
    crunch: 2,
    color: '#c96a2a',
    accent: '#e09a4a',
    summary: 'South Africa’s Indian-influenced mango pickle, hot, oily and fiercely sour.',
    description:
      'Atchar is a South African pickle with clear Indian roots: green mango or mixed vegetables, turmeric, chili, mustard seed and oil, sharpened with vinegar. It is hotter and oilier than a European chutney, and more sour than a relish. It is eaten with curry, rice, bread or simply a spoon.',
    story:
      'Indian indentured laborers brought pickle traditions to Natal in the nineteenth century, and atchar became a South African staple in its own right. The word is related to achar, the Hindi and Urdu term. Different communities have different versions: mango, vegetable, or a mixed “mixed atchar” with carrots, beans and cauliflower.',
    make: [
      'Cut green mango and vegetables into pieces; salt overnight and drain.',
      'Toast mustard seed and grind with turmeric and chili.',
      'Heat oil, add the spices, then the vegetables and vinegar.',
      'Cook briefly, pack into jars, and mature for at least a week.',
    ],
    eat: [
      'With curry and rice',
      'On bread with butter',
      'Beside grilled meat or boerewors',
    ],
    fact:
      'Atchar is often sold by weight from large buckets in South African grocery stores, not in neat little jars.',
    tags: ['spicy', 'mango', 'South African', 'Indian diaspora'],
  },
  {
    slug: 'pickled-fish',
    name: 'Pickled Fish',
    localName: 'Pickled fish',
    aka: 'Cape Malay pickled fish',
    country: 'South Africa',
    region: 'Africa',
    ingredients: 'Fish, vinegar, onion, turmeric, bay leaf, sugar, chili',
    methods: ['Vinegar', 'Sugar'],
    form: 'whole',
    heat: 1,
    tang: 4,
    crunch: 1,
    color: '#b08a4a',
    accent: '#d0aa6a',
    summary: 'Cape Malay fried fish soused in a sweet-sour onion brine, an Easter tradition.',
    description:
      'Fish is fried until crisp, then layered with onions and covered in a warm brine of vinegar, sugar, turmeric, bay and chili. Over a few days the fish absorbs the liquid and the onions soften. It is eaten cold, with bread or hot cross buns, and the flavor is sweet, sour and gently spiced.',
    story:
      'Pickled fish is associated with Easter in the Western Cape, when Christian families traditionally ate it after Lent. The recipe comes from the Cape Malay community, descendants of enslaved and exiled people brought from Southeast Asia by the Dutch. It combines European fish preservation with Southeast Asian spices.',
    make: [
      'Fry firm white fish until just cooked; drain.',
      'Cook sliced onions with turmeric, bay, chili, vinegar and sugar.',
      'Layer fish and onion brine in a dish, making sure the fish is covered.',
      'Refrigerate for at least 2 days; serve cold.',
    ],
    eat: [
      'Cold with bread or hot cross buns',
      'With a green salad',
      'As part of a Cape Malay table',
    ],
    fact:
      'The dish is better after two days. The fish needs time to absorb the brine and lose its fried edge.',
    tags: ['fish', 'Cape Malay', 'Easter', 'sweet-sour'],
  },
  {
    slug: 'pickled-beetroot',
    name: 'Pickled Beetroot',
    localName: 'Pickled beetroot',
    aka: 'Australian beetroot, beetroot relish',
    country: 'Australia & New Zealand',
    region: 'Oceania',
    ingredients: 'Beetroot, vinegar, sugar, salt, cloves, bay',
    methods: ['Vinegar', 'Sugar'],
    form: 'round',
    heat: 0,
    tang: 3,
    crunch: 2,
    color: '#a63a5a',
    accent: '#c05a72',
    summary: 'Sweet-sour beetroot slices, the pink stain on every Australian burger.',
    description:
      'Beetroot is cooked until tender, sliced, and covered in a sweet vinegar brine with cloves and bay. The color is extraordinary, a deep magenta that bleeds into everything it touches. It is sweet, earthy and sour, and in Australia and New Zealand it is a default burger topping.',
    story:
      'Pickled beetroot came to Australia and New Zealand with British settlers, for whom bottled beetroot was a pantry staple. It became a local icon through the burger: beetroot, pineapple, fried egg and bacon is the “Aussie” burger. Home pickling declined with supermarket convenience, but the flavor memory remains.',
    make: [
      'Boil or roast beetroot until tender, then peel and slice.',
      'Heat vinegar, water, sugar, salt, cloves and bay until dissolved.',
      'Pack beetroot into jars and cover with the hot brine.',
      'Seal and refrigerate; it keeps for several weeks.',
    ],
    eat: [
      'On a burger with fried egg and pineapple',
      'With cold roast beef',
      'In a beetroot and feta salad',
    ],
    fact:
      'The pigment, betanin, is used as a natural food dye. It is also why the pickle stains cutting boards permanently.',
    recipe: 'pickled-beets',
    tags: ['beetroot', 'Australian', 'burger', 'sweet-sour'],
  },
];
