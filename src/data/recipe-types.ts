export type RecipeMethod = 'Fermented' | 'Vinegar' | 'Oil' | 'Salt' | 'Sugar';
export type Difficulty = 'Easy' | 'Medium' | 'Project';

export interface IngredientGroup {
  heading?: string;
  items: string[];
}

export interface Step {
  title: string;
  text: string;
}

export interface Recipe {
  slug: string;
  title: string;
  subtitle: string;
  cuisine: string;
  method: RecipeMethod;
  difficulty: Difficulty;
  activeTime: string;
  totalTime: string;
  yield: string;
  intro: string;
  whyItWorks: string;
  ingredients: IngredientGroup[];
  equipment: string[];
  steps: Step[];
  notes: string[];
  storage: string;
  safety?: string;
  variations?: string[];
  tags: string[];
  pickleSlug?: string;
  featured?: boolean;
  /** ISO 8601 durations for structured data */
  prepTime: string;
  cookTime: string;
  schemaTotalTime: string;
}
