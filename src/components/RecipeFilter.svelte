<script lang="ts">
  interface RecipeItem {
    slug: string;
    title: string;
    method: string;
    difficulty: string;
    cuisine: string;
    tags: string[];
    search: string;
  }

  let {
    items,
    methods,
    difficulties,
  }: { items: RecipeItem[]; methods: string[]; difficulties: string[] } = $props();

  let q = $state('');
  let method = $state('All');
  let difficulty = $state('All');
  let visibleCount = $state(items.length);
  let initialized = false;

  function matches(item: RecipeItem): boolean {
    if (method !== 'All' && item.method !== method) return false;
    if (difficulty !== 'All' && item.difficulty !== difficulty) return false;
    if (q.trim() && !item.search.includes(q.trim().toLowerCase())) return false;
    return true;
  }

  function apply() {
    const grid = document.getElementById('recipe-grid');
    if (!grid) return;
    const nodes = Array.from(grid.querySelectorAll<HTMLElement>('[data-recipe-item]'));
    let shown = 0;
    for (const node of nodes) {
      const item = items.find((i) => i.slug === node.dataset.slug);
      const ok = item ? matches(item) : false;
      node.hidden = !ok;
      if (ok) shown++;
    }
    visibleCount = shown;

    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (method !== 'All') params.set('method', method);
    if (difficulty !== 'All') params.set('difficulty', difficulty);
    const suffix = params.toString();
    history.replaceState(null, '', window.location.pathname + (suffix ? `?${suffix}` : '') + window.location.hash);
  }

  function clearAll() {
    q = '';
    method = 'All';
    difficulty = 'All';
  }

  $effect(() => {
    if (!initialized && typeof window !== 'undefined') {
      initialized = true;
      const params = new URLSearchParams(window.location.search);
      q = params.get('q') ?? '';
      method = params.get('method') ?? 'All';
      difficulty = params.get('difficulty') ?? 'All';
    }
    q;
    method;
    difficulty;
    if (initialized) apply();
  });
</script>

<div class="explorer">
  <div class="search-row">
    <label class="search" for="recipe-search">
      <span class="search__icon" aria-hidden="true">⌕</span>
      <input
        id="recipe-search"
        type="search"
        aria-label="Search recipes"
        placeholder="Search recipes, cuisines, ingredients…"
        bind:value={q}
        autocomplete="off"
      />
    </label>
  </div>

  <fieldset class="filter-group">
    <legend>Method</legend>
    <div class="chips">
      <button class="chip" class:active={method === 'All'} onclick={() => (method = 'All')} aria-pressed={method === 'All'}>
        All <span class="count">{items.length}</span>
      </button>
      {#each methods as m}
        <button class="chip" class:active={method === m} onclick={() => (method = m)} aria-pressed={method === m}>
          {m}
        </button>
      {/each}
    </div>
  </fieldset>

  <fieldset class="filter-group">
    <legend>Effort</legend>
    <div class="chips">
      <button class="chip" class:active={difficulty === 'All'} onclick={() => (difficulty = 'All')} aria-pressed={difficulty === 'All'}>
        Any effort
      </button>
      {#each difficulties as d}
        <button class="chip" class:active={difficulty === d} onclick={() => (difficulty = d)} aria-pressed={difficulty === d}>
          {d}
        </button>
      {/each}
    </div>
  </fieldset>

  <div class="result-row">
    <p class="result" aria-live="polite">
      <strong>{visibleCount}</strong> {visibleCount === 1 ? 'recipe' : 'recipes'}
      {#if q || method !== 'All' || difficulty !== 'All'}
        <span class="filtered">filtered</span>
      {/if}
    </p>
    {#if q || method !== 'All' || difficulty !== 'All'}
      <button class="clear" onclick={clearAll}>Clear all ×</button>
    {/if}
  </div>

  {#if visibleCount === 0}
    <div class="empty">
      <p class="empty__big">Nothing in this jar.</p>
      <p>Try a broader search, or <button class="linkish" onclick={clearAll}>clear the filters</button>.</p>
    </div>
  {/if}
</div>

<style>
  .explorer {
    display: grid;
    gap: 1rem;
  }

  .search-row {
    display: grid;
  }

  .search {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    border: 1.5px solid var(--ink);
    background: var(--paper-raised);
    padding: 0 0.9rem;
  }

  .search:focus-within {
    outline: 3px solid var(--chili);
    outline-offset: 2px;
  }

  .search__icon {
    font-size: 1.2rem;
    color: var(--ink-faint);
  }

  .search input {
    flex: 1;
    min-width: 0;
    border: 0;
    background: transparent;
    padding: 0.75rem 0;
    font-size: 0.95rem;
    outline: none;
  }

  .filter-group {
    border: 0;
    padding: 0;
    margin: 0;
    display: grid;
    grid-template-columns: 72px 1fr;
    gap: 0.6rem;
    align-items: start;
  }

  legend {
    font-family: var(--font-mono);
    font-size: 0.6rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--ink-faint);
    padding-top: 0.55rem;
    float: left;
    width: 72px;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .chip {
    padding: 0.4em 0.7em;
    border: 1px solid var(--rule-dark);
    border-radius: 99px;
    background: transparent;
    font-size: 0.78rem;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
  }

  .chip:hover {
    background: var(--paper-deep);
  }

  .chip.active {
    background: var(--ink);
    color: var(--paper);
    border-color: var(--ink);
  }

  .count {
    font-family: var(--font-mono);
    font-size: 0.6rem;
    opacity: 0.6;
  }

  .result-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 0.7rem;
    border-top: 1px solid var(--rule);
  }

  .result {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--ink-soft);
  }

  .result strong {
    color: var(--ink);
    font-size: 0.85rem;
  }

  .filtered {
    color: var(--chili);
  }

  .clear {
    background: transparent;
    border: 0;
    font-family: var(--font-mono);
    font-size: 0.64rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    text-decoration: underline;
    cursor: pointer;
    color: var(--ink-soft);
  }

  .clear:hover {
    color: var(--chili);
  }

  .empty {
    padding: 2rem;
    border: 1.5px dashed var(--rule-dark);
    text-align: center;
    color: var(--ink-soft);
  }

  .empty__big {
    font-family: var(--font-display);
    font-size: 2rem;
    color: var(--ink);
    margin-bottom: 0.4rem;
  }

  .linkish {
    background: none;
    border: 0;
    padding: 0;
    font: inherit;
    text-decoration: underline;
    cursor: pointer;
    color: var(--chili);
  }

  @media (max-width: 640px) {
    .filter-group {
      grid-template-columns: 1fr;
      gap: 0.35rem;
    }

    legend {
      float: none;
      width: auto;
      padding-top: 0;
    }

    .chips {
      flex-wrap: nowrap;
      overflow-x: auto;
      padding-bottom: 0.4rem;
      scrollbar-width: thin;
    }
  }
</style>
