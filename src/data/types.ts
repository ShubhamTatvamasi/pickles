import type { MethodStyle, Region } from '../lib/site';

export type Form = 'spear' | 'leaf' | 'round' | 'strip' | 'whole' | 'flake';

export interface Pickle {
  slug: string;
  name: string;
  localName?: string;
  transliteration?: string;
  aka?: string;
  country: string;
  region: Region;
  ingredients: string;
  methods: MethodStyle[];
  form: Form;
  /** 0–3 */
  heat: number;
  /** 1–5 */
  tang: number;
  /** 1–3 */
  crunch: number;
  color: string;
  accent: string;
  summary: string;
  description: string;
  story: string;
  make: string[];
  eat: string[];
  fact: string;
  recipe?: string;
  tags: string[];
}
