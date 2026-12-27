<script lang="ts">
  import MdToHtml from '#lib/components/MdToHtml.svelte';
  import HtmlToMd from '#lib/components/HtmlToMd.svelte';

  type Mode = 'md-to-html' | 'html-to-md';
  let mode = $state<Mode>('md-to-html');
</script>

<section class="__select-mode" aria-labelledby="select-a-mode">
  <h3 id="select-a-mode">Select a mode</h3>
  <div class="btn-group">
    <label class="btn-theme-1">
      <input type="radio" name="mode" value="md-to-html" class="sr-only" bind:group={mode} />
      Markdown → HTML
    </label>

    <label class="btn-theme-1">
      <input type="radio" name="mode" value="html-to-md" class="sr-only" bind:group={mode} />
      HTML → Markdown
    </label>
  </div>
</section>
{#if mode === 'md-to-html'}
  <MdToHtml />
{:else}
  <HtmlToMd />
{/if}

<style>
  @layer components {
    .__select-mode {
      display: grid;
      gap: 1rem;
    }

    .btn-group {
      display: flex;
      justify-content: safe center;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .btn-group > label {
      display: block;
      cursor: pointer;
      position: relative;

      > input {
        appearance: none;
      }

      &:has(> input:checked) {
        background-color: var(--color-accent);
        color: canvas;
      }

      &:has(> input:focus-visible) {
        outline: solid 1px canvastext;
      }
    }
  }
</style>
