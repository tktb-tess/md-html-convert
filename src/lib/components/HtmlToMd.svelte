<script lang="ts">
  import { htmlToMd } from '#lib/remotes/htom.remote.ts';
  import { addToast } from '#lib/components/global.svelte.ts';
  import { RStorage } from '#lib/modules/storage.svelte.ts';
  import * as v from 'valibot';

  const name = 'html-to-md';
  const input = new RStorage('htom_input', v.string(), '');
  let output = $state('');

  const convert = async () => {
    const item = await input.getItem();
    const { mdText } = await htmlToMd(item);
    output = mdText;
  };
</script>

<section aria-labelledby={name}>
  <h2 id={name}>HTML → Markdown</h2>

  <div class="__area-1">
    <label for="{name}-input">HTML</label>
    <svelte:boundary>
      {const item = $derived(await input.getItem())}
      <textarea
        id="{name}-input"
        spellcheck="false"
        bind:value={() => item, (s) => input.setItem(s)}></textarea>

      {#snippet pending()}
        <p class="loading">loading...</p>
      {/snippet}

      {#snippet failed(_e)}
        <p>Error</p>
      {/snippet}
    </svelte:boundary>
  </div>

  <div class="__btns">
    <button
      type="button"
      class="btn-theme-1 __btn"
      onclick={async (ev) => {
        ev.preventDefault();
        await input.setItem('');
      }}
    >
      消去
    </button>
    <button
      type="button"
      class="btn-theme-1 __btn"
      onclick={async (ev) => {
        ev.preventDefault();
        await convert();
      }}
    >
      変換
    </button>
  </div>

  <p>↓↓↓</p>

  <div class="__area-1">
    <label for="{name}-parsed">Parsed Markdown</label>
    <textarea
      id="{name}-parsed"
      spellcheck="false"
      value={output}
      readonly></textarea>
  </div>

  <button
    class="btn-theme-1 __btn"
    type="button"
    onclick={(ev) => {
      ev.preventDefault();
      navigator.clipboard.writeText(output).then(
        () => addToast('Successfully copied!', 3000, 'info'),
        (e) => {
          console.error(e);
          addToast('Failed to copy', 3000, 'warning');
        },
      );
    }}
  >
    クリップボードにコピー
  </button>
</section>

<style>
  @layer components {
    section {
      display: grid;
      gap: 1rem;
    }

    .__area-1 {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      inline-size: 100%;
    }

    textarea {
      scrollbar-width: thin;
      text-align: start;
    }

    .__btns {
      display: flex;
      justify-content: safe center;
      gap: 1rem;
    }

    .__btn {
      justify-self: safe center;
    }

    .loading {
      min-block-size: 200px;
    }
  }
</style>
