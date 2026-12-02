<script lang="ts">
  interface AtlasItem {
    slug: string;
    name: string;
    region: string;
    country: string;
    methods: string[];
    heat: number;
    search: string;
  }

  let {
    items,
    regions,
    methods,
  }: { items: AtlasItem[]; regions: string[]; methods: string[] } = $props();

  let q = $state('');
  let region = $state('All');
  let method = $state('All');
  let heat = $state('All');
  let sort = $state('name');
  let visibleCount = $state(items.length);
  let initialized = false;

  const heatOptions = [
    { value: 'All', label: 'Any heat' },
    { value: '0', label: 'No heat' },
    { value: '12', label: 'Some heat' },
    { value: '3', label: 'Hot' },
  ];

  function matches(item: AtlasItem): boolean {
    if (region !== 'All' && item.region !== region) return false;
    if (method !== 'All' && !item.methods.includes(method)) return false;
    if (heat === '0' && item.heat !== 0) return false;
    if (heat === '12' && (item.heat < 1 || item.heat > 2)) return false;
    if (heat === '3' && item.heat !== 3) return false;
    if (q.trim()) {
      const needle = q.trim().toLowerCase();
      if (!item.search.includes(needle)) return false;
    }
    return true;
  }

  function apply() {
    const grid = document.getElementById('atlas-grid');
    if (!grid) return;

    const nodes = Array.from(grid.querySelectorAll<HTMLElement>('[data-atlas-item]'));
    let shown = 0;
    for (const node of nodes) {
      const slug = node.dataset.slug ?? '';
      const item = items.find((i) => i.slug === slug);
      const ok = item ? matches(item) : false;
      node.hidden = !ok;
      if (ok) shown++;
    }
    visibleCount = shown;

    const visible = nodes.filter((n) => !n.hidden);
    visible.sort((a, b) => {
      if (sort === 'region') {
        return (a.dataset.region ?? '').localeCompare(b.dataset.region ?? '') ||
          (a.dataset.name ?? '').localeCompare(b.dataset.name ?? '');
      }
      if (sort === 'heat') {
        return Number(a.dataset.heat ?? 0) - Number(b.dataset.heat ?? 0) ||
          (a.dataset.name ?? '').localeCompare(b.dataset.name ?? '');
      }
      return (a.dataset.name ?? '').localeCompare(b.dataset.name ?? '');
    });
    for (const node of visible) grid.appendChild(node);

    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (region !== 'All') params.set('region', region);
    if (method !== 'All') params.set('method', method);
    if (heat !== 'All') params.set('heat', heat);
    if (sort !== 'name') params.set('sort', sort);
    const suffix = params.toString();
    history.replaceState(null, '', window.location.pathname + (suffix ? `?${suffix}` : '') + window.location.hash);
  }

  function clearAll() {
    q = '';
    region = 'All';
    method = 'All';
    heat = 'All';
    sort = 'name';
  }

  function onKeydown(event: KeyboardEvent) {
    const target = event.target as HTMLElement;
    const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
    if (event.key === '/' && !typing) {
      event.preventDefault();
      document.getElementById('atlas-search')?.focus();
    }
  }

  $effect(() => {
    // Read the URL once, after hydration, so links like /atlas/?region=Europe work.
    if (!initialized && typeof window !== 'undefined') {
      initialized = true;
      const params = new URLSearchParams(window.location.search);
      q = params.get('q') ?? '';
      region = params.get('region') ?? 'All';
      method = params.get('method') ?? 'All';
      heat = params.get('heat') ?? 'All';
      sort = params.get('sort') ?? 'name';
    }

    // touch all reactive inputs so the effect re-runs when any changes
    q;
    region;
    method;
    heat;
    sort;
    if (initialized) apply();
  });
</script>

<svelte:window onkeydown={onKeydown} />

<div class="explorer">
  <div class="search-row">
    <label class="search" for="atlas-search">
      <span class="search__icon" aria-hidden="true">⌕</span>
      <input
        id="atlas-search"
        type="search"
        aria-label="Search pickles"
        placeholder="Search pickles, countries, ingredients…"
        bind:value={q}
        autocomplete="off"
      />
      <kbd>/</kbd>
    </label>
    <label class="sort">
      <span>Sort</span>
      <select bind:value={sort}>
        <option value="name">A–Z</option>
        <option value="region">Region</option>
        <option value="heat">Mild → hot</option>
      </select>
    </label>
  </div>

  <fieldset class="filter-group">
    <legend>Region</legend>
    <div class="chips">
      <button class="chip" class:active={region === 'All'} onclick={() => (region = 'All')} aria-pressed={region === 'All'}>
        All <span class="count">{items.length}</span>
      </button>
      {#each regions as r}
        <button class="chip" class:active={region === r} onclick={() => (region = r)} aria-pressed={region === r}>
          {r}
        </button>
      {/each}
    </div>
  </fieldset>

  <fieldset class="filter-group">
    <legend>Method</legend>
    <div class="chips">
      <button class="chip" class:active={method === 'All'} onclick={() => (method = 'All')} aria-pressed={method === 'All'}>
        All
      </button>
      {#each methods as m}
        <button class="chip" class:active={method === m} onclick={() => (method = m)} aria-pressed={method === m}>
          {m}
        </button>
      {/each}
    </div>
  </fieldset>

  <fieldset class="filter-group">
    <legend>Heat</legend>
    <div class="chips">
      {#each heatOptions as option}
        <button
          class="chip"
          class:active={heat === option.value}
          onclick={() => (heat = option.value)}
          aria-pressed={heat === option.value}
        >
          {option.label}
        </button>
      {/each}
    </div>
  </fieldset>

  <div class="result-row">
    <p class="result" aria-live="polite">
      <strong>{visibleCount}</strong> {visibleCount === 1 ? 'pickle' : 'pickles'}
      {#if q || region !== 'All' || method !== 'All' || heat !== 'All'}
        <span class="filtered">filtered</span>
      {/if}
    </p>
    {#if q || region !== 'All' || method !== 'All' || heat !== 'All' || sort !== 'name'}
      <button class="clear" onclick={clearAll}>Clear all ×</button>
    {/if}
  </div>

  {#if visibleCount === 0}
    <div class="empty">
      <p class="empty__big">No jar here.</p>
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
    gap: 0.7rem;
    grid-template-columns: 1fr auto;
    align-items: stretch;
  }

  .search {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    border: 1.5px solid var(--ink);
    background: var(--paper-raised);
    padding: 0 0.9rem;
    min-width: 0;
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

  .search kbd {
    font-family: var(--font-mono);
    font-size: 0.62rem;
    border: 1px solid var(--rule-dark);
    padding: 0.1em 0.4em;
    color: var(--ink-faint);
  }

  .sort {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    border: 1.5px solid var(--ink);
    background: var(--paper-raised);
    padding: 0 0.7rem;
    font-family: var(--font-mono);
    font-size: 0.62rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .sort select {
    border: 0;
    background: transparent;
    font-family: var(--font-body);
    font-size: 0.82rem;
    padding: 0.65rem 0;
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
    .search-row {
      grid-template-columns: 1fr;
    }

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
