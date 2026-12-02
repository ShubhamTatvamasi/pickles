import rss from '@astrojs/rss';
import { articles } from '../data/learn';
import { allRecipes } from '../data/recipes';
import { SITE } from '../lib/site';

export async function GET() {
  const base = `${SITE.url}${SITE.base}`;
  const date = new Date('2026-12-02T09:00:00Z');

  const articleItems = articles.map((article) => ({
    title: article.title,
    description: article.description,
    link: `${base}/learn/${article.slug}/`,
    pubDate: date,
    categories: [article.category, 'Guide'],
  }));

  const recipeItems = allRecipes.map((recipe) => ({
    title: `Recipe: ${recipe.title}`,
    description: `${recipe.subtitle} ${recipe.intro}`,
    link: `${base}/recipes/${recipe.slug}/`,
    pubDate: date,
    categories: [recipe.method, 'Recipe', recipe.cuisine],
  }));

  return rss({
    title: 'Brine — notes from the pickle world',
    description: SITE.description,
    site: `${SITE.url}${SITE.base}/`,
    items: [...articleItems, ...recipeItems],
    customData: '<language>en</language>',
  });
}
