<script lang="ts">
  import { mdToHtml } from '#lib/remotes/mtoh.remote.ts';
  import { addToast } from '#lib/components/global.svelte.ts';
  import { runeStorage } from '#lib/modules/storage.svelte.ts';
  import * as v from 'valibot';

  const name = 'md-to-html';
  const input = runeStorage('mtoh_input', v.string(), '');
  let output = $state('');

  const convert = async () => {
    const { htmlText } = await mdToHtml(input.current);
    output = htmlText;
  };
</script>

<section aria-labelledby={name}>
  <h2 id={name}>Markdown → HTML</h2>

  <div class="__area-1">
    <label for="{name}-input">Markdown</label>

    <textarea
      id="{name}-input"
      spellcheck="false"
      bind:value={input.current}></textarea>
  </div>

  <div class="__btns">
    <button
      class="btn-theme-1 __btn"
      type="button"
      onclick={async (ev) => {
        ev.preventDefault();
        input.current = '';
      }}
    >
      消去
    </button>
    <button
      class="btn-theme-1 __btn"
      type="button"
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
    <label for="{name}-parsed">Parsed HTML</label>
    <textarea
      id="{name}-parsed"
      spellcheck="false"
      readonly
      value={output}></textarea>
  </div>
  <button
    class="btn-theme-1 __btn"
    type="button"
    onclick={(ev) => {
      ev.preventDefault();

      navigator.clipboard.writeText(output).then(
        () => addToast('Successfully copied!', 99999, 'info'),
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
  }
</style>
