export interface ArticleMeta {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'Science' | 'History' | 'Safety' | 'Craft' | 'Culture' | 'Health';
  readingTime: string;
  order: number;
  accent: string;
  featured?: boolean;
}

export const articles: ArticleMeta[] = [
  {
    slug: 'science',
    title: 'What Is Actually Happening in the Jar',
    subtitle: 'Osmosis, lactic acid bacteria and the chemistry of sour.',
    description:
      'A practical explanation of the microbiology and chemistry behind pickling: salt, pH, lactic acid bacteria, enzymes, color change and crunch.',
    category: 'Science',
    readingTime: '8 min',
    order: 1,
    accent: '#d9e24f',
    featured: true,
  },
  {
    slug: 'history',
    title: 'Four Thousand Years of Sour',
    subtitle: 'From Tigris Valley cucumbers to the global pickle aisle.',
    description:
      'A timeline of pickling across Mesopotamia, China, Rome, India, Korea, Europe and the Americas, with notes on what the evidence actually supports.',
    category: 'History',
    readingTime: '9 min',
    order: 2,
    accent: '#e0a03a',
    featured: true,
  },
  {
    slug: 'safety',
    title: 'The Rules That Keep Pickles Safe',
    subtitle: 'pH 4.6, botulism, salt ratios and the limits of intuition.',
    description:
      'A clear guide to pickling safety: acidity, salt concentration, water-bath canning, refrigeration, mold versus kahm yeast, and when to throw the batch out.',
    category: 'Safety',
    readingTime: '10 min',
    order: 3,
    accent: '#cf4a2d',
    featured: true,
  },
  {
    slug: 'methods',
    title: 'Seven Ways to Pickle',
    subtitle: 'Fermentation, vinegar, salt, oil, koji, sugar and alcohol.',
    description:
      'The major pickling methods explained side by side, with what each one does to texture, flavor, shelf life and safety.',
    category: 'Craft',
    readingTime: '8 min',
    order: 4,
    accent: '#6f9c92',
    featured: true,
  },
  {
    slug: 'equipment',
    title: 'The Pickle Kit',
    subtitle: 'What you actually need, what you can improvise, and what to skip.',
    description:
      'Jars, crocks, weights, airlocks, pH meters and canners: a practical equipment guide for beginning and experienced picklers.',
    category: 'Craft',
    readingTime: '6 min',
    order: 5,
    accent: '#c9a227',
  },
  {
    slug: 'troubleshooting',
    title: 'Cloudy, Soft, Moldy, Fizzy',
    subtitle: 'A field guide to things that go wrong in the jar.',
    description:
      'Diagnose common pickle problems: cloudy brine, kahm yeast, mold, soft pickles, hollow pickles, pink brine and excessive fizz.',
    category: 'Safety',
    readingTime: '7 min',
    order: 6,
    accent: '#a63a5a',
  },
  {
    slug: 'health',
    title: 'Pickles, Probiotics and Salt',
    subtitle: 'What the science says, and what it does not.',
    description:
      'A measured look at the health effects of pickles: live cultures, sodium, vitamin C, histamine, and the difference between fermented and vinegar pickles.',
    category: 'Health',
    readingTime: '7 min',
    order: 7,
    accent: '#8a9a4a',
  },
  {
    slug: 'culture',
    title: 'Kimjang, Delis and Pickle Festivals',
    subtitle: 'The social life of a preserved vegetable.',
    description:
      'How pickles build community: Korean kimjang, New York deli culture, Indian achar rituals, Eastern European winter stores and modern pickle festivals.',
    category: 'Culture',
    readingTime: '8 min',
    order: 8,
    accent: '#b04a35',
  },
];

export const articleBySlug = new Map(articles.map((a) => [a.slug, a]));
