<script lang="ts">
  import '#style/app.css';
  import OGP from '#lib/components/OGP.svelte';
  import Toast from '#lib/components/Toast.svelte';
  import { APP_NAME, APP_NAME_SUB } from '$app/env/public';
  import { asset } from '$app/paths';

  const { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={asset('favicon.svg')} type="image/svg+xml" />
  <title>{APP_NAME} | {APP_NAME_SUB}</title>
</svelte:head>

<OGP title={APP_NAME} description={APP_NAME_SUB} path={'/'} />

<Toast />
<div class="__container">
  <header>
    <hgroup class="__title">
      <h1>{APP_NAME}</h1>
      <p>〜 {APP_NAME_SUB} 〜</p>
    </hgroup>
  </header>
  <aside class="l-side"></aside>
  <main>
    {@render children()}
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
      place-content: safe center;
      place-items: safe center;
      text-wrap: balance;
      block-size: 12rem;

      > h1 {
        font-weight: 250;
      }
    }
  }
</style>
