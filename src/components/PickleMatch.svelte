<script lang="ts">
  import { tick } from 'svelte';

  interface MatchPickle {
    slug: string;
    name: string;
    country: string;
    region: string;
    summary: string;
    tags: string[];
    methods: string[];
    heat: number;
    tang: number;
    crunch: number;
    color: string;
    accent: string;
    href: string;
  }

  let { pickles }: { pickles: MatchPickle[] } = $props();

  type Eat = 'sandwich' | 'rice' | 'tacos' | 'cheese';
  type Time = 'quick' | 'days' | 'weeks' | 'months';
  type Pleasure = 'crunch' | 'heat' | 'sour' | 'funky';

  let step = $state(0);
  let eat = $state<Eat | null>(null);
  let time = $state<Time | null>(null);
  let pleasure = $state<Pleasure | null>(null);
  let heading: HTMLHeadingElement | undefined = $state();

  const questions = [
    {
      title: 'What is on the plate?',
      hint: 'Pick the meal you actually eat most.',
      options: [
        { value: 'sandwich', label: 'Sandwich or burger', desc: 'Deli, cheese, fried chicken, a proper lunch.' },
        { value: 'rice', label: 'Rice, dal or noodles', desc: 'A bowl of something warm and plain.' },
        { value: 'tacos', label: 'Tacos or grilled meat', desc: 'Smoke, char, lime and heat.' },
        { value: 'cheese', label: 'Cheese or eggs', desc: 'A board, a breakfast, something rich.' },
      ],
    },
    {
      title: 'How much time do you have?',
      hint: 'Be honest. A month-long project is not a weeknight hobby.',
      options: [
        { value: 'quick', label: '20 minutes', desc: 'A jar tonight, eaten this week.' },
        { value: 'days', label: 'A few days', desc: 'A short ferment or a fridge pickle.' },
        { value: 'weeks', label: 'A few weeks', desc: 'A proper ferment or a sun-cured jar.' },
        { value: 'months', label: 'A month or more', desc: 'A project with a real payoff.' },
      ],
    },
    {
      title: 'What do you want from it?',
      hint: 'The first thing you notice when you bite in.',
      options: [
        { value: 'crunch', label: 'Crunch', desc: 'A loud snap, cold and clean.' },
        { value: 'heat', label: 'Heat', desc: 'Chili, mustard, ginger, a slow burn.' },
        { value: 'sour', label: 'Sour', desc: 'A direct hit of acid.' },
        { value: 'funky', label: 'Funky depth', desc: 'Fermentation, umami, something alive.' },
      ],
    },
  ];

  const eatTerms: Record<Eat, string[]> = {
    sandwich: ['sandwich', 'deli', 'burger', 'cheddar', 'condiment', 'pub', 'American', 'British'],
    rice: ['rice', 'curry', 'Indian', 'Japanese', 'Korean', 'Chinese', 'Myanmar', 'noodles', 'Andhra'],
    tacos: ['taco', 'Mexican', 'spicy', 'condiment', 'escabeche', 'curtido', 'pupusa', 'grilled'],
    cheese: ['cheese', 'charcuterie', 'British', 'European', 'sweet-sour', 'eggs', 'pub'],
  };

  function score(p: MatchPickle): number {
    let s = 0;
    const blob = `${p.name} ${p.country} ${p.region} ${p.tags.join(' ')} ${p.summary}`.toLowerCase();

    for (const term of eatTerms[eat ?? 'sandwich']) {
      if (blob.includes(term.toLowerCase())) s += 2;
    }

    if (time === 'quick') {
      if (p.tags.includes('quick') || p.methods.includes('Vinegar') || p.methods.includes('Sugar')) s += 4;
      if (p.methods.includes('Fermented')) s -= 2;
    } else if (time === 'days') {
      if (p.tags.includes('quick') || p.methods.includes('Vinegar')) s += 3;
      if (p.methods.includes('Fermented')) s += 1;
    } else if (time === 'weeks') {
      if (p.methods.includes('Fermented') || p.methods.includes('Oil') || p.methods.includes('Koji & bran')) s += 3;
      if (p.tags.includes('aged') || p.tags.includes('sun-cured')) s += 1;
    } else if (time === 'months') {
      if (p.methods.includes('Fermented') || p.methods.includes('Oil') || p.methods.includes('Koji & bran')) s += 4;
      if (p.tags.includes('aged') || p.tags.includes('traditional')) s += 1;
    }

    if (pleasure === 'crunch') s += p.crunch * 2;
    if (pleasure === 'heat') s += p.heat * 2.5;
    if (pleasure === 'sour') s += p.tang * 1.3;
    if (pleasure === 'funky') {
      if (p.methods.includes('Fermented') || p.methods.includes('Koji & bran')) s += 4;
      const funk = ['fermented', 'probiotic', 'umami', 'fish', 'soy', 'nukazuke', 'funky'];
      if (funk.some((f) => blob.includes(f))) s += 2;
    }

    return s;
  }

  const results = $derived(
    [...pickles].sort((a, b) => score(b) - score(a)).slice(0, 3),
  );

  async function focusHeading() {
    await tick();
    heading?.focus();
  }

  function choose(value: string) {
    if (step === 0) eat = value as Eat;
    if (step === 1) time = value as Time;
    if (step === 2) pleasure = value as Pleasure;
    step += 1;
    void focusHeading();
  }

  function back() {
    if (step > 0) {
      step -= 1;
      void focusHeading();
    }
  }

  function reset() {
    step = 0;
    eat = null;
    time = null;
    pleasure = null;
    void focusHeading();
  }

  const labels = ['Closest jar', 'Also worth a look', 'Wildcard'];
</script>

<div class="match">
  {#if step < 3}
    <div class="progress">
      <span class="mono">Question {step + 1} / 3</span>
      <div class="bar"><span style={`width:${((step + 1) / 3) * 100}%`}></span></div>
    </div>

    <h3 bind:this={heading} tabindex="-1">{questions[step].title}</h3>
    <p class="hint">{questions[step].hint}</p>

    <div class="options">
      {#each questions[step].options as option}
        <button onclick={() => choose(option.value)}>
          <span class="option-label">{option.label}</span>
          <span class="option-desc">{option.desc}</span>
        </button>
      {/each}
    </div>

    {#if step > 0}
      <button class="back" onclick={back}>← Back</button>
    {/if}
  {:else}
    <div class="results-head">
      <h3 bind:this={heading} class="mono" tabindex="-1">Your three jars</h3>
      <button class="back" onclick={reset}>Start over ↺</button>
    </div>

    <div class="results">
      {#each results as p, i}
        <a class="result" href={p.href} style={`--pc:${p.color};--pa:${p.accent}`}>
          <span class="swatch"></span>
          <div class="result-copy">
            <span class="result-label">{labels[i]}</span>
            <h4>{p.name}</h4>
            <p class="result-meta">{p.country} · {p.region}</p>
            <p>{p.summary}</p>
          </div>
          <span class="arrow" aria-hidden="true">→</span>
        </a>
      {/each}
    </div>

    <p class="disclaimer">
      Matches are a parlour game, not a guarantee. Read the entry, then decide.
    </p>
  {/if}
</div>

<style>
  .match {
    border: 1.5px solid var(--ink);
    background: var(--paper-raised);
    padding: 1.2rem;
    box-shadow: 6px 6px 0 var(--ink);
  }

  .progress {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.4rem;
  }

  .progress .mono {
    font-size: 0.58rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--ink-faint);
    white-space: nowrap;
  }

  .bar {
    flex: 1;
    height: 4px;
    background: var(--rule);
  }

  .bar span {
    display: block;
    height: 100%;
    background: var(--chili);
    transition: width 0.25s var(--ease);
  }

  h3 {
    font-size: clamp(1.7rem, 3.5vw, 2.4rem);
    line-height: 1.02;
    margin-bottom: 0.4rem;
  }

  .hint {
    color: var(--ink-soft);
    font-size: 0.86rem;
    margin-bottom: 1.2rem;
  }

  .options {
    display: grid;
    gap: 0.5rem;
  }

  .options button {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    text-align: left;
    padding: 0.85rem 1rem;
    border: 1.5px solid var(--ink);
    background: var(--paper-raised);
    cursor: pointer;
    transition: background 0.14s, transform 0.14s, box-shadow 0.14s;
  }

  .options button:hover {
    background: var(--acid);
    color: var(--on-acid);
    transform: translate(-2px, -2px);
    box-shadow: 3px 3px 0 var(--ink);
  }

  .options button:hover .option-desc {
    color: var(--on-acid);
  }

  .option-label {
    font-family: var(--font-display);
    font-size: 1.2rem;
    font-weight: 620;
    line-height: 1.1;
  }

  .option-desc {
    font-size: 0.78rem;
    color: var(--ink-soft);
  }

  .back {
    margin-top: 1rem;
    background: none;
    border: 0;
    padding: 0.2rem 0;
    font-family: var(--font-mono);
    font-size: 0.62rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--ink-soft);
    cursor: pointer;
    text-decoration: underline;
  }

  .back:hover {
    color: var(--chili);
  }

  .results-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1rem;
    padding-bottom: 0.7rem;
    border-bottom: 1px solid var(--rule);
  }

  .results-head .mono {
    font-size: 0.6rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--ink-faint);
  }

  .results-head .back {
    margin: 0;
  }

  .results {
    display: grid;
    gap: 0.6rem;
  }

  .result {
    display: grid;
    grid-template-columns: 8px 1fr auto;
    gap: 0.9rem;
    align-items: center;
    padding: 0.85rem 0.9rem;
    border: 1px solid var(--rule-dark);
    background: var(--paper-raised);
    color: var(--ink);
    text-decoration: none;
    transition: background 0.14s, border-color 0.14s;
  }

  .result:hover {
    background: color-mix(in srgb, var(--pc) 14%, var(--paper-raised));
    border-color: var(--ink);
  }

  .swatch {
    width: 8px;
    height: 100%;
    min-height: 64px;
    background: var(--pc);
    border: 1px solid var(--ink);
  }

  .result-label {
    font-family: var(--font-mono);
    font-size: 0.52rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--chili);
  }

  .result h4 {
    font-family: var(--font-display);
    font-size: 1.3rem;
    margin: 0.1rem 0;
  }

  .result-meta {
    font-family: var(--font-mono);
    font-size: 0.55rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--ink-faint);
    margin-bottom: 0.25rem;
  }

  .result-copy p:last-child {
    margin: 0;
    font-size: 0.78rem;
    line-height: 1.4;
    color: var(--ink-soft);
  }

  .arrow {
    font-size: 1.1rem;
  }

  .disclaimer {
    margin: 1rem 0 0;
    font-family: var(--font-mono);
    font-size: 0.56rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--ink-faint);
  }

  @media (min-width: 620px) {
    .match {
      padding: 1.6rem;
    }
    .options {
      grid-template-columns: 1fr 1fr;
    }
  }
</style>
