import type { Pickle } from './types';
import { eastAsia } from './pickles/east-asia';
import { southeastAsia } from './pickles/southeast-asia';
import { southAsia } from './pickles/south-asia';
import { middleEast } from './pickles/middle-east';
import { europe } from './pickles/europe';
import { americas } from './pickles/americas';
import { africaOceania } from './pickles/africa-oceania';
import { REGIONS, type Region } from '../lib/site';

export type { Pickle, Form } from './types';

export const allPickles: Pickle[] = [
  ...eastAsia,
  ...southeastAsia,
  ...southAsia,
  ...middleEast,
  ...europe,
  ...americas,
  ...africaOceania,
].sort((a, b) => a.name.localeCompare(b.name));

// Fail loudly during the build if a slug is duplicated or missing.
const seen = new Set<string>();
for (const pickle of allPickles) {
  if (seen.has(pickle.slug)) throw new Error(`Duplicate pickle slug: ${pickle.slug}`);
  seen.add(pickle.slug);
}

export const pickleBySlug = new Map(allPickles.map((p) => [p.slug, p]));

export function getPickle(slug: string): Pickle {
  const pickle = pickleBySlug.get(slug);
  if (!pickle) throw new Error(`Unknown pickle: ${slug}`);
  return pickle;
}

export const regionCounts = REGIONS.map((region) => ({
  region,
  count: allPickles.filter((p) => p.region === region).length,
})).filter((entry) => entry.count > 0);

export const featuredPickles = [
  'baechu-kimchi',
  'kosher-dill',
  'aam-ka-achar',
  'sauerkraut',
  'preserved-lemon',
  'tursu',
  'curtido',
  'umeboshi',
]
  .map((slug) => pickleBySlug.get(slug))
  .filter((p): p is Pickle => Boolean(p));

export function picklesInRegion(region: Region, limit?: number): Pickle[] {
  const list = allPickles.filter((p) => p.region === region);
  return limit ? list.slice(0, limit) : list;
}

export function relatedPickles(pickle: Pickle, limit = 3): Pickle[] {
  const sameRegion = allPickles.filter(
    (p) => p.slug !== pickle.slug && p.region === pickle.region,
  );
  const sameMethod = allPickles.filter(
    (p) =>
      p.slug !== pickle.slug &&
      p.region !== pickle.region &&
      p.methods.some((m) => pickle.methods.includes(m)),
  );
  return [...sameRegion, ...sameMethod].slice(0, limit);
}
