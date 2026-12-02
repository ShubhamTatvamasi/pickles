<script lang="ts">
  let { label = 'Print recipe' }: { label?: string } = $props();
</script>

<button class="print-btn" type="button" onclick={() => window.print()}>
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="7" />
  </svg>
  {label}
</button>

<style>
  .print-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.6em 0.9em;
    border: 1.5px solid var(--ink);
    background: var(--paper-raised);
    font-family: var(--font-mono);
    font-size: 0.64rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    cursor: pointer;
    width: 100%;
    justify-content: center;
  }

  .print-btn:hover {
    background: var(--acid);
    color: var(--on-acid);
  }
</style>
