import type { Recipe } from './recipe-types';
import { fermentedRecipes } from './recipes/fermented';
import { vinegarRecipes } from './recipes/vinegar';

export type { Recipe } from './recipe-types';

export const allRecipes: Recipe[] = [...fermentedRecipes, ...vinegarRecipes];

const seen = new Set<string>();
for (const recipe of allRecipes) {
  if (seen.has(recipe.slug)) throw new Error(`Duplicate recipe slug: ${recipe.slug}`);
  seen.add(recipe.slug);
}

export const recipeBySlug = new Map(allRecipes.map((r) => [r.slug, r]));

export function getRecipe(slug: string): Recipe {
  const recipe = recipeBySlug.get(slug);
  if (!recipe) throw new Error(`Unknown recipe: ${slug}`);
  return recipe;
}

export const featuredRecipes = [
  'fermented-dill-pickles',
  'sauerkraut',
  'baechu-kimchi',
  'refrigerator-dill-pickles',
  'mango-achar',
  'bread-and-butter-pickles',
]
  .map((slug) => recipeBySlug.get(slug))
  .filter((r): r is Recipe => Boolean(r));

export function recipeForPickle(pickleSlug: string): Recipe | undefined {
  return allRecipes.find((r) => r.pickleSlug === pickleSlug);
}

export function relatedRecipes(recipe: Recipe, limit = 3): Recipe[] {
  return allRecipes
    .filter((r) => r.slug !== recipe.slug && (r.method === recipe.method || r.cuisine === recipe.cuisine))
    .concat(allRecipes.filter((r) => r.slug !== recipe.slug))
    .filter((r, i, arr) => arr.findIndex((x) => x.slug === r.slug) === i)
    .slice(0, limit);
}
