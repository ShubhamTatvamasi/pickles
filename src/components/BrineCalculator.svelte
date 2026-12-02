<script lang="ts">
  let mode = $state<'salt' | 'vinegar'>('salt');

  // salt brine
  let veg = $state(1000);
  let water = $state(1500);
  let saltPct = $state(3.5);

  // vinegar brine
  let vinegar = $state(240);
  let water2 = $state(240);
  let salt2 = $state(12);
  let sugar2 = $state(10);
  let acidity = $state(5);

  const total = $derived(Math.max(0, Number(veg) || 0) + Math.max(0, Number(water) || 0));
  const saltGrams = $derived(Math.round((total * (Number(saltPct) || 0)) / 100));
  const saltTeaspoons = $derived((saltGrams / 6).toFixed(1));

  const vinTotal = $derived(Math.max(0, Number(vinegar) || 0) + Math.max(0, Number(water2) || 0));
  const vinShare = $derived(vinTotal > 0 ? Math.round((Number(vinegar) / vinTotal) * 100) : 0);
  const saltPct2 = $derived(vinTotal > 0 ? ((Number(salt2) / vinTotal) * 100).toFixed(1) : '0');
  const sugarPct2 = $derived(vinTotal > 0 ? ((Number(sugar2) / vinTotal) * 100).toFixed(1) : '0');
  const waterExceeds = $derived(Number(water2) > Number(vinegar));

  const saltNote = $derived(
    saltPct < 2.5
      ? 'Below the usual fermentation range. Only use with a tested recipe and keep it cool.'
      : saltPct <= 4.5
        ? 'A typical range for vegetable fermentation. Keep the vegetables submerged.'
        : 'A strong brine, suited to cucumbers and slower ferments. Do not use for cabbage without a tested recipe.',
  );

  function preset(name: 'kraut' | 'half' | 'dill' | 'kimchi') {
    mode = 'salt';
    if (name === 'kraut') {
      veg = 1000;
      water = 0;
      saltPct = 2;
    } else if (name === 'half') {
      veg = 1000;
      water = 1500;
      saltPct = 3.5;
    } else if (name === 'dill') {
      veg = 1800;
      water = 2000;
      saltPct = 5;
    } else {
      veg = 2000;
      water = 0;
      saltPct = 5;
    }
  }
</script>

<div class="calc">
  <div class="tabs" role="tablist" aria-label="Brine type">
    <button
      role="tab"
      aria-selected={mode === 'salt'}
      class:active={mode === 'salt'}
      onclick={() => (mode = 'salt')}
    >
      Salt brine
    </button>
    <button
      role="tab"
      aria-selected={mode === 'vinegar'}
      class:active={mode === 'vinegar'}
      onclick={() => (mode = 'vinegar')}
    >
      Vinegar brine
    </button>
  </div>

  {#if mode === 'salt'}
    <div class="panel">
      <div class="presets">
        <span class="label">Presets</span>
        <button onclick={() => preset('kraut')}>Sauerkraut 2%</button>
        <button onclick={() => preset('half')}>Half-sour 3.5%</button>
        <button onclick={() => preset('dill')}>Dill 5%</button>
        <button onclick={() => preset('kimchi')}>Kimchi salt 5%</button>
      </div>

      <div class="fields">
        <label>
          <span>Vegetables (g)</span>
          <input type="number" min="0" step="10" bind:value={veg} />
        </label>
        <label>
          <span>Water (g/ml)</span>
          <input type="number" min="0" step="10" bind:value={water} />
        </label>
        <label>
          <span>Salt target ({saltPct}%)</span>
          <input type="range" min="1" max="8" step="0.1" bind:value={saltPct} />
        </label>
      </div>

      <output class="result" aria-live="polite">
        <div class="big">
          <strong>{saltGrams}</strong>
          <span>g salt</span>
        </div>
        <div class="result-meta">
          <span>≈ {saltTeaspoons} tsp fine salt</span>
          <span>Batch: {total.toLocaleString()} g</span>
          <span>{saltPct}% of total weight</span>
        </div>
        <p class="note">{saltNote}</p>
      </output>

      <p class="formula">
        grams of salt = (vegetables + water) × salt % ÷ 100. For dry-salted cabbage or kimchi,
        set water to 0 and use the vegetable weight.
      </p>
    </div>
  {:else}
    <div class="panel">
      <div class="fields">
        <label>
          <span>Vinegar (ml)</span>
          <input type="number" min="0" step="10" bind:value={vinegar} />
        </label>
        <label>
          <span>Water (ml)</span>
          <input type="number" min="0" step="10" bind:value={water2} />
        </label>
        <label>
          <span>Vinegar acidity (%)</span>
          <input type="number" min="0" max="10" step="0.5" bind:value={acidity} />
        </label>
        <label>
          <span>Salt (g)</span>
          <input type="number" min="0" step="1" bind:value={salt2} />
        </label>
        <label>
          <span>Sugar (g)</span>
          <input type="number" min="0" step="1" bind:value={sugar2} />
        </label>
      </div>

      <output class="result" aria-live="polite">
        <div class="big">
          <strong>{vinShare}%</strong>
          <span>vinegar share</span>
        </div>
        <div class="result-meta">
          <span>{vinTotal.toLocaleString()} ml total</span>
          <span>Salt {saltPct2}%</span>
          <span>Sugar {sugarPct2}%</span>
          <span>Acidity {acidity}%</span>
        </div>
        {#if Number(acidity) < 5}
          <p class="warn">This vinegar is below 5% acidity. Do not use it for shelf-stable pickling.</p>
        {/if}
        {#if waterExceeds}
          <p class="warn">
            Water exceeds vinegar. This is only safe as a refrigerator pickle, and only if a
            tested recipe supports the ratio.
          </p>
        {:else}
          <p class="note">
            Equal or greater vinegar than water is a common safe starting point for quick
            pickles. Refrigerate unless you water-bath process.
          </p>
        {/if}
      </output>

      <p class="formula">
        Vinegar share = vinegar ÷ (vinegar + water). Salt and sugar percentages are approximate,
        based on volume. Always follow a tested recipe for shelf-stable canning.
      </p>
    </div>
  {/if}
</div>

<style>
  .calc {
    border: 1.5px solid var(--ink);
    background: var(--paper-raised);
    box-shadow: 6px 6px 0 var(--ink);
  }

  .tabs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border-bottom: 1.5px solid var(--ink);
  }

  .tabs button {
    padding: 0.8rem 1rem;
    border: 0;
    background: transparent;
    font-family: var(--font-mono);
    font-size: 0.66rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
  }

  .tabs button + button {
    border-left: 1.5px solid var(--ink);
  }

  .tabs button.active {
    background: var(--acid);
    color: var(--on-acid);
    font-weight: 700;
  }

  .panel {
    padding: 1.2rem;
  }

  .presets {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.4rem;
    padding-bottom: 1rem;
    margin-bottom: 1rem;
    border-bottom: 1px solid var(--rule);
  }

  .label,
  .fields span {
    font-family: var(--font-mono);
    font-size: 0.58rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--ink-faint);
  }

  .presets button {
    padding: 0.3em 0.6em;
    border: 1px solid var(--rule-dark);
    background: transparent;
    font-size: 0.72rem;
    cursor: pointer;
    border-radius: 99px;
  }

  .presets button:hover {
    background: var(--ink);
    color: var(--paper);
  }

  .fields {
    display: grid;
    gap: 0.9rem;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  }

  .fields label {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }

  .fields input[type='number'] {
    border: 1.5px solid var(--ink);
    background: var(--paper-raised);
    padding: 0.55rem 0.6rem;
    font-family: var(--font-mono);
    font-size: 0.95rem;
    width: 100%;
  }

  .fields input[type='range'] {
    accent-color: var(--brine);
    margin-top: 0.7rem;
  }

  .result {
    display: block;
    margin-top: 1.3rem;
    padding: 1rem;
    background: var(--brine);
    color: var(--cream);
  }

  .big {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
  }

  .big strong {
    font-family: var(--font-display);
    font-size: clamp(2.8rem, 6vw, 4rem);
    line-height: 0.9;
    color: var(--acid);
    font-weight: 700;
  }

  .big span {
    font-family: var(--font-mono);
    font-size: 0.62rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #b9cfc2;
  }

  .result-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1rem;
    margin-top: 0.7rem;
    font-family: var(--font-mono);
    font-size: 0.6rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: #9bb8a9;
  }

  .note,
  .warn {
    margin: 0.8rem 0 0;
    font-size: 0.82rem;
    line-height: 1.5;
    color: #dbe8df;
  }

  .warn {
    color: #ffd9c9;
    border-left: 3px solid var(--chili);
    padding-left: 0.7rem;
  }

  .formula {
    margin: 1rem 0 0;
    font-size: 0.75rem;
    line-height: 1.5;
    color: var(--ink-faint);
    font-family: var(--font-mono);
  }

  @media (min-width: 640px) {
    .panel {
      padding: 1.5rem;
    }
  }
</style>
