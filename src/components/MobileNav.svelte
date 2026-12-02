<script lang="ts">
  interface NavItem {
    href: string;
    label: string;
  }

  let { nav, current }: { nav: NavItem[]; current: string } = $props();
  let open = $state(false);
  let dialog: HTMLDialogElement | undefined = $state();
  let closeButton: HTMLButtonElement | undefined = $state();
  let burger: HTMLButtonElement | undefined = $state();
  let wasOpen = false;

  function close() {
    open = false;
  }

  function isActive(href: string) {
    return current === href || current.startsWith(href.replace(/\/$/, '') + '/');
  }

  function onDialogClick(event: MouseEvent) {
    if (event.target !== dialog || !dialog) return;
    const bounds = dialog.getBoundingClientRect();
    const outside =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom;
    if (outside) close();
  }

  $effect(() => {
    document.body.style.overflow = open ? 'hidden' : '';

    if (open && dialog && !dialog.open) {
      dialog.showModal();
      closeButton?.focus();
    } else if (!open && dialog?.open) {
      dialog.close();
    }

    if (!open && wasOpen) burger?.focus();
    wasOpen = open;

    return () => {
      document.body.style.overflow = '';
    };
  });
</script>

<button
  bind:this={burger}
  class="burger"
  type="button"
  aria-label={open ? 'Close menu' : 'Open menu'}
  aria-expanded={open}
  aria-controls="mobile-menu"
  onclick={() => (open = !open)}
>
  <span class:open></span>
  <span class:open></span>
  <span class:open></span>
</button>

<dialog
  bind:this={dialog}
  id="mobile-menu"
  class="sheet"
  aria-label="Site menu"
  onclick={onDialogClick}
  onclose={close}
>
  <div class="sheet__head">
    <span class="mono">Menu</span>
    <button bind:this={closeButton} class="sheet__close" type="button" onclick={close} aria-label="Close menu">Close ×</button>
  </div>
  <nav aria-label="Mobile">
    {#each nav as item, i}
      <a
        href={item.href}
        class:active={isActive(item.href)}
        aria-current={isActive(item.href) ? 'page' : undefined}
        onclick={close}
      >
        <span class="num">{String(i + 1).padStart(2, '0')}</span>
        {item.label}
      </a>
    {/each}
  </nav>
  <div class="sheet__foot">
    <a class="btn btn--primary" href={nav[0]?.href ?? '/'} onclick={close}>Browse all pickles</a>
    <p class="small muted">Fifty-three pickles. Eight regions. One very old technology.</p>
  </div>
</dialog>

<style>
  .burger {
    margin-left: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 44px;
    height: 44px;
    padding: 10px;
    background: transparent;
    border: 1.5px solid var(--ink);
    border-radius: 2px;
    cursor: pointer;
  }

  .burger span {
    display: block;
    height: 2px;
    width: 100%;
    background: var(--ink);
    transition: transform 0.2s ease, opacity 0.2s;
  }

  .burger span.open:nth-child(1) {
    transform: translateY(7px) rotate(45deg);
  }
  .burger span.open:nth-child(2) {
    opacity: 0;
  }
  .burger span.open:nth-child(3) {
    transform: translateY(-7px) rotate(-45deg);
  }

  .sheet {
    position: fixed;
    inset: 0 0 0 auto;
    width: min(88vw, 420px);
    max-width: 100%;
    height: 100dvh;
    max-height: 100dvh;
    margin: 0;
    background: var(--paper);
    color: var(--ink);
    border: 0;
    border-left: 2px solid var(--ink);
    padding: 1.2rem 1.4rem 2rem;
    overflow-y: auto;
  }

  .sheet[open] {
    display: flex;
    flex-direction: column;
    animation: slide 0.28s var(--ease) both;
  }

  .sheet::backdrop {
    background: rgb(10 36 27 / 0.55);
    backdrop-filter: blur(2px);
  }

  @keyframes slide {
    from {
      transform: translateX(100%);
    }
    to {
      transform: none;
    }
  }

  .sheet__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 1rem;
    border-bottom: 1.5px solid var(--ink);
  }

  .sheet__close {
    background: transparent;
    border: 0;
    font-weight: 600;
    cursor: pointer;
    padding: 0.4rem;
  }

  nav {
    display: flex;
    flex-direction: column;
    margin-top: 0.5rem;
  }

  nav a {
    display: flex;
    align-items: baseline;
    gap: 0.9rem;
    padding: 0.85rem 0;
    border-bottom: 1px solid var(--rule);
    font-family: var(--font-display);
    font-size: 1.75rem;
    font-weight: 600;
    text-decoration: none;
  }

  nav a.active {
    color: var(--chili);
  }

  .num {
    font-family: var(--font-mono);
    font-size: 0.65rem;
    color: var(--ink-faint);
  }

  .sheet__foot {
    margin-top: auto;
    padding-top: 2rem;
    display: grid;
    gap: 1rem;
  }

  @media (min-width: 940px) {
    .burger {
      display: none;
    }
  }
</style>
