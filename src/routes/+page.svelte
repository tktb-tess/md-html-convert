<script lang="ts">
  import Toast from '#lib/components/Toast.svelte';
  import MdToHtml from '#lib/components/MdToHtml.svelte';
  import HtmlToMd from '#lib/components/HtmlToMd.svelte';
  import OGP from '#lib/components/OGP.svelte';

  const title = 'HTML ⇄ Markdown';
  const subTitle = 'HTML と Markdown の変換';

  type Mode = 'md-to-html' | 'html-to-md';
  let mode = $state<Mode>('md-to-html');

  $inspect(mode).with(console.log);
</script>

<svelte:head>
  <title>{title} | {subTitle}</title>
</svelte:head>

<OGP {title} description={subTitle} path={'/'} />

<Toast />
<div class="__container">
  <header>
    <hgroup class="__title">
      <h1>{title}</h1>
      <p>〜 {subTitle} 〜</p>
    </hgroup>
  </header>
  <aside class="l-side"></aside>
  <main>
    <section class="__select-mode" aria-labelledby="select-a-mode">
      <h3 id="select-a-mode">Select a mode</h3>
      <div class="btn-group">
        <label class="btn-theme-1">
          <input
            type="radio"
            name="mode"
            value="md-to-html"
            class="sr-only"
            bind:group={mode}
          />
          Markdown → HTML
        </label>

        <label class="btn-theme-1">
          <input
            type="radio"
            name="mode"
            value="html-to-md"
            class="sr-only"
            bind:group={mode}
          />
          HTML → Markdown
        </label>
      </div>
    </section>
    {#if mode === 'md-to-html'}
      <MdToHtml />
    {:else}
      <HtmlToMd />
    {/if}
  </main>
  <aside class="r-side"></aside>
  <footer></footer>
</div>

<style>
  @layer components {
    .__container {
      display: flow-root;

      @media (width >= 80rem) {
        display: grid;
      }

      grid-template-areas:
        'h h h'
        'l m r'
        'f f f';

      grid-template-columns:
        minmax(min(var(--spacing-min-side), 50%), 1fr)
        minmax(0, var(--spacing-max-main))
        minmax(min(var(--spacing-min-side), 50%), 1fr);

      grid-template-rows: auto 1fr auto;
    }

    header {
      grid-area: h;
      display: flow-root;
      background-color: var(--color-side);
    }

    main {
      grid-area: m;
      display: grid;
      gap: 1.5rem;
      padding-block: 2rem;
      background: canvas;
      padding-inline: var(--spacing-gutter);
      text-align: center;
      min-block-size: 100lvb;
      align-content: start;
    }

    .l-side {
      grid-area: l;
    }

    .r-side {
      grid-area: r;
    }

    .l-side,
    .r-side {
      display: none;

      @media (width >= 80rem) {
        display: flow-root;
      }

      background-color: var(--color-side);
    }

    footer {
      grid-area: f;
      display: flow-root;
    }

    .__title {
      display: grid;
      gap: 0.5rem;
      text-align: center;
      grid-template-columns: auto;
      justify-items: safe center;
      text-wrap: balance;
      margin-block: 2rem;

      > h1 {
        font-weight: 250;
      }
    }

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
