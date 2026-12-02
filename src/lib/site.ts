export const SITE = {
  name: 'Brine',
  tagline: 'The Pickle Atlas',
  description:
    'A deep field guide to the pickled world: 53 pickles, the science of fermentation, food-safety rules, and tested recipes from every continent.',
  url: 'https://shubhamtatvamasi.com',
  base: '/pickles',
  author: 'Shubham Tatvamasi',
  repo: 'https://github.com/shubhamtatvamasi/pickles',
} as const;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the Astro base path. */
export function url(path = '/'): string {
  if (!path.startsWith('/')) path = `/${path}`;
  return `${base}${path}`;
}

/** Absolute canonical URL for a path. */
export function canonical(path = '/'): string {
  return `${SITE.url}${url(path)}`;
}

export const NAV = [
  { href: '/atlas/', label: 'Atlas' },
  { href: '/recipes/', label: 'Recipes' },
  { href: '/learn/', label: 'Learn' },
  { href: '/tools/', label: 'Tools' },
  { href: '/about/', label: 'About' },
] as const;

export const REGIONS = [
  'East Asia',
  'Southeast Asia',
  'South Asia',
  'Middle East & Caucasus',
  'Europe',
  'Africa',
  'The Americas',
  'Oceania',
] as const;

export type Region = (typeof REGIONS)[number];

export const METHOD_STYLES = [
  'Fermented',
  'Vinegar',
  'Salt',
  'Oil',
  'Koji & bran',
  'Sugar',
  'Alcohol',
] as const;

export type MethodStyle = (typeof METHOD_STYLES)[number];

export const REGION_BLURBS: Record<Region, string> = {
  'East Asia':
    'Salt, rice bran, sake lees, chili and time. The deepest pickle vocabulary on earth, from Korea’s onggi jars to Kyoto’s pickle stalls.',
  'Southeast Asia':
    'Bright, fast and often sweet-sour: vinegar, palm sugar, lime and fish sauce, with the fermented tea leaves of Myanmar as the outlier.',
  'South Asia':
    'Oil, salt, sun and a pharmacy of spices. Indian achar is less a side than a season in a jar, matured on rooftops for weeks.',
  'Middle East & Caucasus':
    'The old Persian word for sour travels from Iran to the Balkans. Vinegar, brine and mountains of garlic, turnip and herbs.',
  Europe:
    'A larder against winter. Cabbage, cucumbers, herring, walnuts and beetroot, preserved in salt, vinegar and the odd barrel of beer.',
  Africa:
    'North African torshi, Cape Malay pickled fish and Indian-influenced atchar: sweet, hot, sour and built for hot climates.',
  'The Americas':
    'New World vegetables meet Old World brine. Deli dills, bread-and-butter chips, curtido, escabeche and the Mississippi koolickle.',
  Oceania:
    'A short, sharp tradition shaped by British settlers and a long growing season. Beetroot on burgers is the national tell.',
};
