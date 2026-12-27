<script lang="ts">
  import { toasts, dismissToast } from './global.svelte';
</script>

{#if toasts.size > 0}
  <div class="__toast-root">
    {#each toasts as [key, toast] (key)}
      <div data-type={toast.type} class="__toast-elem">
        <p>{toast.text}</p>
        <button
          aria-label="通知を閉じる"
          class="__dismiss-btn"
          onclick={(ev) => {
            ev.preventDefault();
            dismissToast(key);
          }}
        ></button>
      </div>
    {/each}
  </div>
{/if}

<style>
  @layer components {
    @keyframes --k-toast {
      from {
        opacity: 0;
        translate: 25px 0;
      }

      to {
        opacity: 1;
        translate: 0 0;
      }
    }

    .__toast-root {
      position: fixed;
      z-index: calc(infinity);
      inset: 0;
      display: grid;
      gap: 0.5rem;
      padding-block-end: 1rem;
      padding-inline-end: 1rem;
      place-content: safe end;
      pointer-events: none;
    }

    .__toast-elem {
      grid-template-columns: auto 1rem;
      display: grid;
      gap: 0.5rem;
      padding: 1rem;
      inline-size: 20rem;
      max-inline-size: 100lvi;
      animation: --k-toast 300ms var(--transition-tf-1);
      pointer-events: auto;
      border-radius: 0.25rem;
      line-height: 1;
      color: canvas;

      --color-info: oklch(54.6% 0.245 262.881);
      --color-warning: oklch(79.5% 0.184 86.047);
      --color-caution: oklch(57.7% 0.245 27.325);
      --color-ok: oklch(62.7% 0.194 149.214);

      &[data-type='info'] {
        background-color: var(--color-info);
      }

      &[data-type='warning'] {
        background-color: var(--color-warning);
      }

      &[data-type='caution'] {
        background-color: var(--color-caution);
      }

      &[data-type='ok'] {
        background-color: var(--color-ok);
      }
    }

    .__dismiss-btn {
      display: grid;
      place-content: safe center;
      border: none;
      padding: 0;

      &::before,
      &::after {
        content: '';
        grid-column: 1 / -1;
        grid-row: 1 / -1;
        inline-size: 1rem;
        border-block-end: solid 2px currentColor;
      }

      &::before {
        rotate: 45deg;
      }

      &::after {
        rotate: -45deg;
      }
    }
  }
</style>
